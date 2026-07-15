import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent.parent

DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{PROJECT_ROOT / 'data' / 'aif.db'}")
ASSETS_DIR = Path(os.getenv("ASSETS_DIR", PROJECT_ROOT / "data" / "assets"))

COMFYUI_ADDRESS = os.getenv("COMFYUI_ADDRESS", "127.0.0.1:8188")
COMFYUI_CLIENT_ID = os.getenv("COMFYUI_CLIENT_ID", "aif-client")
COMFYUI_INPUT_DIR = Path(os.getenv("COMFYUI_INPUT_DIR", r"C:\AI\ComfyUI\input"))

FLUX_DEV_CHECKPOINT = os.getenv("FLUX_DEV_CHECKPOINT", "flux1-dev-fp8.safetensors")
FLUX_KONTEXT_MODEL = os.getenv("FLUX_KONTEXT_MODEL", "flux1-dev-kontext_fp8_scaled.safetensors")
FLUX_VAE = os.getenv("FLUX_VAE", "ae.safetensors")
FLUX_CLIP_L = os.getenv("FLUX_CLIP_L", "clip_l.safetensors")
FLUX_T5XXL = os.getenv("FLUX_T5XXL", "t5xxl_fp8_e4m3fn_scaled.safetensors")
FLUX_GUIDANCE = float(os.getenv("FLUX_GUIDANCE", "3.5"))
FLUX_STEPS = int(os.getenv("FLUX_STEPS", "12"))
FLUX_WIDTH = int(os.getenv("FLUX_WIDTH", "1024"))
FLUX_HEIGHT = int(os.getenv("FLUX_HEIGHT", "1024"))

OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
OLLAMA_MODEL_IMAGE = os.getenv("OLLAMA_MODEL_IMAGE", "huihui_ai/llama3.2-abliterate:3b")
OLLAMA_MODEL_CREATOR = os.getenv("OLLAMA_MODEL_CREATOR", "huihui_ai/dolphin3-abliterated:8b")

ASSETS_DIR.mkdir(parents=True, exist_ok=True)
COMFYUI_INPUT_DIR.mkdir(parents=True, exist_ok=True)
