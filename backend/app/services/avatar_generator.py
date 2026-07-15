import time
from pathlib import Path

from app.core.config import ASSETS_DIR
from app.core.comfyui import (
    build_flux_dev_workflow,
    build_flux_kontext_workflow,
    queue_prompt,
    wait_for_completion,
    get_output_filename,
    get_image,
)


def generate_avatar(
    positive: str,
    seed: int,
    prefix: str,
    ref_image_path: str | None = None,
) -> tuple[str, str]:
    safe_prefix = "".join(c for c in prefix if c.isalnum() or c in "_-").replace(" ", "_")[:50]

    if ref_image_path and Path(ref_image_path).exists():
        workflow = build_flux_kontext_workflow(positive, seed, safe_prefix, ref_image_path)
        model_used = "kontext"
    else:
        workflow = build_flux_dev_workflow(positive, seed, safe_prefix)
        model_used = "dev"

    response = queue_prompt(workflow)
    prompt_id = response["prompt_id"]

    history = wait_for_completion(prompt_id)
    result = get_output_filename(history, prompt_id)
    if not result:
        raise RuntimeError("A imagem nao foi gerada pelo ComfyUI.")

    filename, subfolder, folder_type = result
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    output_path = ASSETS_DIR / f"{safe_prefix}.png"
    image_data = get_image(filename, subfolder, folder_type)
    output_path.write_bytes(image_data)

    return str(output_path), model_used


def generate_for_character(user_message: str, character: dict, identity_prompt: str, use_llm: bool = True) -> dict:
    seed = int(time.time()) % 100000

    if use_llm:
        from app.services.llm import interpret_request, build_positive_prompt
        parsed = interpret_request(user_message)
        scenario = parsed.get("scenario", "custom")
        positive = build_positive_prompt(parsed, identity_prompt)
    else:
        scenario = "direct"
        positive = f"aidmaNSFWunlock. {identity_prompt}. {user_message}. Photorealistic, highly detailed, professional photography."

    prefix = f"{character['name']}_{scenario}_{int(time.time())}"

    ref_image = character.get("reference_image_path")

    output_path, model_used = generate_avatar(positive, seed, prefix, ref_image)

    return {
        "file_path": output_path,
        "scenario": scenario,
        "prompt": positive,
        "model_used": model_used,
    }
