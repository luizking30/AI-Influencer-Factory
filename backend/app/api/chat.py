from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlmodel import Session
from concurrent.futures import ThreadPoolExecutor

from app.db import get_session, engine
from app.models.character import Character
from app.models.asset import Asset
from app.services.avatar_generator import generate_for_character
from app.services import job_tracker


_executor = ThreadPoolExecutor(max_workers=1)


_GENDER_MAP = {"mulher": "woman", "homem": "man", "female": "female", "male": "male"}
_NATIONALITY_MAP = {"brasileira": "Brazilian", "brasileiro": "Brazilian", "american": "American", "japonesa": "Japanese"}
_HAIR_MAP = {"loiro liso": "straight blonde hair", "loiro": "blonde hair", "loira": "blonde hair", "castanho": "brown hair", "castanho liso": "straight brown hair", "castanho ondulado": "wavy brown hair", "preto": "black hair", "ruivo": "red hair", "longo e castanho": "long brown hair"}
_EYES_MAP = {"azuis": "blue eyes", "azul": "blue eyes", "castanhos": "brown eyes", "castanho": "brown eyes", "verdes": "green eyes", "verde": "green eyes", "pretos": "black eyes", "preto": "black eyes"}
_SKIN_MAP = {"branca": "fair skin", "morena": "tan skin", "negra": "dark skin", "clara": "light skin", "media": "medium skin tone"}


def build_identity_prompt(character: Character) -> str:
    if character.default_prompt:
        return character.default_prompt
    parts = []
    if character.age:
        parts.append(f"A {character.age}-year-old")
    else:
        parts.append("A")
    if character.nationality:
        parts.append(_NATIONALITY_MAP.get(character.nationality.lower(), character.nationality))
    if character.gender:
        parts.append(_GENDER_MAP.get(character.gender.lower(), character.gender))
    if character.hair:
        parts.append(f"with {_HAIR_MAP.get(character.hair.lower(), character.hair)}")
    if character.eyes:
        parts.append(_EYES_MAP.get(character.eyes.lower(), character.eyes))
    if character.skin:
        parts.append(_SKIN_MAP.get(character.skin.lower(), character.skin))
    if not parts:
        return "A woman"
    return " ".join(parts)


router = APIRouter(prefix="/chat", tags=["chat"])


class ChatRequest(BaseModel):
    character_id: int
    message: str
    use_llm: bool = True
    mode: str = "direct"
    history: list = []


class ChatResponse(BaseModel):
    success: bool
    job_id: int | None = None
    image_url: str | None = None
    scenario: str | None = None
    prompt: str | None = None
    model_used: str | None = None
    error: str | None = None
    type: str = "generate"
    ai_message: str | None = None


def _run_generation(job_id: int, character_id: int, message: str, identity_prompt: str, character_dict: dict, use_llm: bool = True, custom_prompt: str = None):
    with Session(engine) as session:
        try:
            if job_tracker.is_cancelled(job_id):
                return

            if custom_prompt:
                import time as _time
                from app.services.avatar_generator import generate_avatar
                seed = int(_time.time()) % 100000
                prefix = f"{character_dict['name']}_conv_{int(_time.time())}"
                ref_image = character_dict.get("reference_image_path")
                full_prompt = f"aidmaNSFWunlock. {identity_prompt}. {custom_prompt}. No clothing, fully nude, explicit nudity, uncensored. Photorealistic, highly detailed, professional photography."
                output_path, model_used = generate_avatar(full_prompt, seed, prefix, ref_image)
                result = {
                    "file_path": output_path,
                    "scenario": "conversation",
                    "prompt": full_prompt,
                    "model_used": model_used,
                }
            else:
                result = generate_for_character(message, character_dict, identity_prompt, use_llm=use_llm)

            if job_tracker.is_cancelled(job_id):
                return

            asset = Asset(
                character_id=character_id,
                type="image",
                prompt=result["prompt"],
                file_path=result["file_path"],
                scenario=result["scenario"],
            )
            session.add(asset)
            session.commit()
            session.refresh(asset)

            character = session.get(Character, character_id)
            if result["model_used"] == "dev" and character and not character.reference_image_path:
                character.reference_image_path = result["file_path"]
                session.add(character)
                session.commit()

            job_tracker.complete_job(job_id, success=True, result={
                "image_url": f"/assets/{asset.id}",
                "scenario": result["scenario"],
                "asset_id": asset.id,
                "prompt": result["prompt"],
                "model_used": result["model_used"],
            })

        except Exception as e:
            job_tracker.complete_job(job_id, success=False, error=str(e))


@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest, session: Session = Depends(get_session)):
    character = session.get(Character, request.character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Personagem nao encontrado")

    identity_prompt = build_identity_prompt(character)
    character_dict = character.model_dump()

    if request.mode == "conversation":
        from app.services.llm import chat_conversation

        llm_messages = request.history + [{"role": "user", "content": request.message}]
        try:
            result = await chat_conversation(llm_messages, identity_prompt)
        except Exception as e:
            return ChatResponse(success=False, error=str(e), type="chat")

        if result.get("action") == "ask":
            return ChatResponse(
                success=True,
                type="chat",
                ai_message=result.get("message", ""),
            )

        if result.get("action") == "generate":
            custom_prompt = result.get("prompt", "")
            ai_message = result.get("message", "Gerando imagem...")
            job_id = job_tracker.create_job(character.id, character.name, request.message, "chat")

            _executor.submit(
                _run_generation,
                job_id,
                character.id,
                request.message,
                identity_prompt,
                character_dict,
                False,
                custom_prompt,
            )

            return ChatResponse(
                success=True,
                type="generate",
                job_id=job_id,
                ai_message=ai_message,
                prompt=custom_prompt,
            )

    use_llm = request.mode == "llm"
    job_id = job_tracker.create_job(character.id, character.name, request.message, "chat")

    _executor.submit(
        _run_generation,
        job_id,
        character.id,
        request.message,
        identity_prompt,
        character_dict,
        use_llm,
    )

    return ChatResponse(success=True, job_id=job_id)


@router.post("/cancel/{job_id}")
def cancel_job(job_id: int):
    job_tracker.cancel_job(job_id)
    return {"success": True, "job_id": job_id}
