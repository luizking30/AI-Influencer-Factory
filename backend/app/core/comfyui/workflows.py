import shutil
from app.core.config import (
    FLUX_DEV_CHECKPOINT,
    FLUX_KONTEXT_MODEL,
    FLUX_VAE,
    FLUX_CLIP_L,
    FLUX_T5XXL,
    FLUX_GUIDANCE,
    FLUX_STEPS,
    FLUX_WIDTH,
    FLUX_HEIGHT,
    COMFYUI_INPUT_DIR,
)


def build_flux_dev_workflow(
    positive: str,
    seed: int,
    prefix: str,
    width: int = FLUX_WIDTH,
    height: int = FLUX_HEIGHT,
    steps: int = FLUX_STEPS,
) -> dict:
    """FLUX.1 Dev FP8 — text-to-image from scratch (no reference image)."""
    return {
        "10": {
            "inputs": {"ckpt_name": FLUX_DEV_CHECKPOINT},
            "class_type": "CheckpointLoaderSimple",
        },
        "20": {
            "inputs": {
                "lora_name": "aidmaNSFWunlock-FLUX-V0.2.safetensors",
                "strength_model": 0.7,
                "strength_clip": 0.7,
                "model": ["10", 0],
                "clip": ["10", 1],
            },
            "class_type": "LoraLoader",
        },
        "6": {
            "inputs": {"text": positive, "clip": ["20", 1]},
            "class_type": "CLIPTextEncode",
        },
        "33": {
            "inputs": {"text": "", "clip": ["20", 1]},
            "class_type": "CLIPTextEncode",
        },
        "35": {
            "inputs": {"guidance": FLUX_GUIDANCE, "conditioning": ["6", 0]},
            "class_type": "FluxGuidance",
        },
        "27": {
            "inputs": {"width": width, "height": height, "batch_size": 1},
            "class_type": "EmptySD3LatentImage",
        },
        "31": {
            "inputs": {
                "seed": seed,
                "steps": steps,
                "cfg": 1.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
                "model": ["20", 0],
                "positive": ["35", 0],
                "negative": ["33", 0],
                "latent_image": ["27", 0],
            },
            "class_type": "KSampler",
        },
        "8": {
            "inputs": {"samples": ["31", 0], "vae": ["10", 2]},
            "class_type": "VAEDecode",
        },
        "9": {
            "inputs": {"filename_prefix": prefix, "images": ["8", 0]},
            "class_type": "SaveImage",
        },
    }


def build_flux_kontext_workflow(
    positive: str,
    seed: int,
    prefix: str,
    ref_image_path: str,
    width: int = FLUX_WIDTH,
    height: int = FLUX_HEIGHT,
    steps: int = FLUX_STEPS,
) -> dict:
    """FLUX.1 Kontext Dev — image editing with natural face consistency.

    Takes a reference image and a text prompt describing the edit.
    Maintains character identity natively without IP-Adapter or PuLID.
    """
    ref_filename = shutil.copy(ref_image_path, COMFYUI_INPUT_DIR / f"{prefix}_ref.png").name

    return {
        "1": {
            "inputs": {"unet_name": FLUX_KONTEXT_MODEL, "weight_dtype": "fp8_e4m3fn"},
            "class_type": "UNETLoader",
        },
        "2": {
            "inputs": {
                "clip_name1": FLUX_T5XXL,
                "clip_name2": FLUX_CLIP_L,
                "type": "flux",
            },
            "class_type": "DualCLIPLoader",
        },
        "20": {
            "inputs": {
                "lora_name": "aidmaNSFWunlock-FLUX-V0.2.safetensors",
                "strength_model": 0.7,
                "strength_clip": 0.7,
                "model": ["1", 0],
                "clip": ["2", 0],
            },
            "class_type": "LoraLoader",
        },
        "3": {
            "inputs": {"vae_name": FLUX_VAE},
            "class_type": "VAELoader",
        },
        "4": {
            "inputs": {"image": ref_filename},
            "class_type": "LoadImage",
        },
        "5": {
            "inputs": {"pixels": ["4", 0], "vae": ["3", 0]},
            "class_type": "VAEEncode",
        },
        "6": {
            "inputs": {"text": positive, "clip": ["20", 1]},
            "class_type": "CLIPTextEncode",
        },
        "7": {
            "inputs": {"text": "", "clip": ["20", 1]},
            "class_type": "CLIPTextEncode",
        },
        "8": {
            "inputs": {"guidance": FLUX_GUIDANCE, "conditioning": ["6", 0]},
            "class_type": "FluxGuidance",
        },
        "9": {
            "inputs": {
                "seed": seed,
                "steps": steps,
                "cfg": 1.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
                "model": ["20", 0],
                "positive": ["8", 0],
                "negative": ["7", 0],
                "latent_image": ["5", 0],
            },
            "class_type": "KSampler",
        },
        "10": {
            "inputs": {"samples": ["9", 0], "vae": ["3", 0]},
            "class_type": "VAEDecode",
        },
        "11": {
            "inputs": {"filename_prefix": prefix, "images": ["10", 0]},
            "class_type": "SaveImage",
        },
    }
