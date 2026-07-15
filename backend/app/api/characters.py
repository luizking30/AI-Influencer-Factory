from typing import List
from pydantic import BaseModel
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlmodel import Session, select

from app.db import get_session, engine
from app.models.character import Character
from app.models.asset import Asset
from app.services.llm import chat_create_character
from app.services.avatar_generator import generate_avatar
from app.services import job_tracker
from concurrent.futures import ThreadPoolExecutor

_base_executor = ThreadPoolExecutor(max_workers=1)

router = APIRouter(prefix="/characters", tags=["characters"])


class ChatMessage(BaseModel):
    role: str
    content: str


class CreateCharacterChatRequest(BaseModel):
    messages: List[ChatMessage]


class CreateCharacterChatResponse(BaseModel):
    action: str
    message: str = ""
    character: dict = {}


@router.post("/", response_model=Character)
def create_character(character: Character, session: Session = Depends(get_session)):
    session.add(character)
    session.commit()
    session.refresh(character)
    return character


@router.get("/", response_model=List[Character])
def list_characters(session: Session = Depends(get_session)):
    return session.exec(select(Character)).all()


@router.get("/{character_id}", response_model=Character)
def get_character(character_id: int, session: Session = Depends(get_session)):
    character = session.get(Character, character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Personagem nao encontrado")
    return character


@router.put("/{character_id}", response_model=Character)
def update_character(character_id: int, updated: Character, session: Session = Depends(get_session)):
    character = session.get(Character, character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Personagem nao encontrado")

    data = updated.model_dump(exclude_unset=True)
    for key, value in data.items():
        setattr(character, key, value)

    session.add(character)
    session.commit()
    session.refresh(character)
    return character


@router.delete("/{character_id}")
def delete_character(character_id: int, session: Session = Depends(get_session)):
    character = session.get(Character, character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Personagem nao encontrado")
    session.delete(character)
    session.commit()
    return {"ok": True}


@router.post("/chat/create", response_model=CreateCharacterChatResponse)
def chat_create_character_endpoint(req: CreateCharacterChatRequest):
    messages = [{"role": m.role, "content": m.content} for m in req.messages]
    try:
        result = chat_create_character(messages)
        return CreateCharacterChatResponse(
            action=result.get("action", "ask"),
            message=result.get("message", ""),
            character=result.get("character", {}),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro no LLM: {str(e)}")


def _run_base_generation(job_id: int, character_id: int, positive: str, seed: int, prefix: str):
    with Session(engine) as session:
        try:
            if job_tracker.is_cancelled(job_id):
                return

            output_path, model_used = generate_avatar(positive, seed, prefix, None)

            if job_tracker.is_cancelled(job_id):
                return

            asset = Asset(
                character_id=character_id,
                type="image",
                prompt=positive,
                file_path=output_path,
                scenario="base_portrait",
            )
            session.add(asset)
            session.commit()
            session.refresh(asset)

            character = session.get(Character, character_id)
            if character:
                character.reference_image_path = output_path
                session.add(character)
                session.commit()

            job_tracker.complete_job(job_id, success=True, result={
                "image_url": f"/assets/{asset.id}",
                "asset_id": asset.id,
            })

        except Exception as e:
            job_tracker.complete_job(job_id, success=False, error=str(e))


@router.post("/{character_id}/generate-base")
def generate_base_portrait(character_id: int, nude: bool = False, session: Session = Depends(get_session)):
    character = session.get(Character, character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Personagem nao encontrado")

    _GENDER_MAP = {"mulher": "woman", "homem": "man", "female": "female", "male": "male"}
    _NATIONALITY_MAP = {"brasileira": "Brazilian", "brasileiro": "Brazilian", "american": "American", "japonesa": "Japanese"}
    _HAIR_MAP = {"loiro liso": "straight blonde hair", "loiro": "blonde hair", "loira": "blonde hair", "castanho": "brown hair", "castanho liso": "straight brown hair", "castanho ondulado": "wavy brown hair", "preto": "black hair", "ruivo": "red hair"}
    _EYES_MAP = {"azuis": "blue eyes", "azul": "blue eyes", "castanhos": "brown eyes", "castanho": "brown eyes", "verdes": "green eyes", "verde": "green eyes"}
    _SKIN_MAP = {"branca": "fair skin", "morena": "tan skin", "negra": "dark skin", "clara": "light skin"}

    parts = ["aidmaNSFWunlock."]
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

    if nude:
        parts.append("completely naked, full body visible, bare breasts exposed, nipples visible, pussy visible, no clothing. confident expression looking at camera.")
    else:
        parts.append("Portrait photo, looking at camera, neutral expression, simple studio background.")
        if character.style:
            parts.append(f"Wearing {character.style}.")

    parts.append("Photorealistic, highly detailed, professional photography.")

    positive = " ".join(parts)
    import time
    seed = int(time.time()) % 100000
    prefix = f"{character.name}_base_{int(time.time())}"

    job_id = job_tracker.create_job(character.id, character.name, "Foto base", "base_portrait")

    _base_executor.submit(
        _run_base_generation,
        job_id,
        character.id,
        positive,
        seed,
        prefix,
    )

    return {"success": True, "job_id": job_id}


@router.get("/{character_id}/avatar")
def get_character_avatar(character_id: int, session: Session = Depends(get_session)):
    character = session.get(Character, character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Personagem nao encontrado")
    if not character.reference_image_path:
        raise HTTPException(status_code=404, detail="Sem imagem de referencia")
    return FileResponse(character.reference_image_path)
