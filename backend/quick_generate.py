import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from app.services.avatar_generator import generate_avatar

POSITIVE = "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, warm smile, relaxed pose, wearing a red bikini, on a sunny beach with palm trees and blue ocean, golden hour lighting, photorealistic, highly detailed, professional photography."

REF_IMAGE = r"c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\data\assets\luna_base_ref.png"

if __name__ == "__main__":
    seed = int(time.time()) % 100000
    prefix = f"luna_biquini_praia_{int(time.time())}"
    print(f"Gerando: {prefix}")
    print(f"Prompt: {POSITIVE[:100]}...")
    print(f"Seed: {seed}")
    print(f"Ref: {REF_IMAGE}")

    output, model_used = generate_avatar(POSITIVE, seed, prefix, REF_IMAGE)
    print(f"Modelo: {model_used}")
    print(f"Imagem salva em: {output}")
