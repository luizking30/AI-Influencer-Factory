import json
import urllib.request
import urllib.parse
import time
import os

COMFYUI_URL = "http://127.0.0.1:8188"
OUTPUT_DIR = r"C:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\data\assets"

workflow = {
    "3": {
        "class_type": "KSampler",
        "inputs": {
            "seed": 12345,
            "steps": 25,
            "cfg": 7.5,
            "sampler_name": "euler",
            "scheduler": "normal",
            "denoise": 1.0,
            "model": ["4", 0],
            "positive": ["6", 0],
            "negative": ["7", 0],
            "latent_image": ["5", 0]
        }
    },
    "4": {
        "class_type": "CheckpointLoaderSimple",
        "inputs": {
            "ckpt_name": "realistic_vision_v6.safetensors"
        }
    },
    "5": {
        "class_type": "EmptyLatentImage",
        "inputs": {
            "width": 512,
            "height": 768,
            "batch_size": 1
        }
    },
    "6": {
        "class_type": "CLIPTextEncode",
        "inputs": {
            "text": "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, warm smile, wearing a red bikini, on a sunny beach with palm trees, photorealistic, 8K, cinematic lighting",
            "clip": ["4", 1]
        }
    },
    "7": {
        "class_type": "CLIPTextEncode",
        "inputs": {
            "text": "ugly, blurry, low quality, distorted face, bad anatomy",
            "clip": ["4", 1]
        }
    },
    "8": {
        "class_type": "VAEDecode",
        "inputs": {
            "samples": ["3", 0],
            "vae": ["4", 2]
        }
    },
    "9": {
        "class_type": "SaveImage",
        "inputs": {
            "filename_prefix": "luna_test",
            "images": ["8", 0]
        }
    }
}

print("Enviando workflow para ComfyUI...")
data = json.dumps({"prompt": workflow}).encode("utf-8")
req = urllib.request.Request(
    f"{COMFYUI_URL}/prompt",
    data=data,
    headers={"Content-Type": "application/json"}
)
try:
    resp = json.loads(urllib.request.urlopen(req).read())
except urllib.error.HTTPError as e:
    print(f"Erro {e.code}: {e.read().decode('utf-8')}")
    exit(1)
pid = resp["prompt_id"]
print(f"Prompt queued: {pid}")
print("Aguardando conclusão...")

for i in range(120):
    time.sleep(2)
    hist = json.loads(urllib.request.urlopen(f"{COMFYUI_URL}/history/{pid}").read())
    if pid in hist:
        break
    print(f"  ...aguardando ({i*2}s)")
else:
    print("Timeout: a imagem nao foi gerada em 240s.")
    exit(1)

outputs = hist[pid]["outputs"]
img_info = outputs["9"]["images"][0]
print(f"Image: {img_info['filename']} subfolder: {img_info['subfolder']}")

img_url = (
    f"{COMFYUI_URL}/view?"
    f"filename={urllib.parse.quote(img_info['filename'])}"
    f"&subfolder={urllib.parse.quote(img_info.get('subfolder', ''))}"
    f"&type={img_info.get('type', 'output')}"
)
img_data = urllib.request.urlopen(img_url).read()

os.makedirs(OUTPUT_DIR, exist_ok=True)
out_path = os.path.join(OUTPUT_DIR, "luna_sd15_test.png")
with open(out_path, "wb") as f:
    f.write(img_data)

print(f"Imagem salva em: {out_path}")
print(f"Tamanho: {len(img_data) / 1024:.0f} KB")
