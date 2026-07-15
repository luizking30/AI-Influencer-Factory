# Model Registry — AI Influencer Factory

Inventário detalhado de todos os modelos de IA utilizados pelo projeto. Cada modelo é versionado com checksum, licença, source e workflow version. Quando um modelo muda no HuggingFace, sabemos exatamente qual versão o projeto utiliza.

> Para desempenho medido por hardware, ver `docs/Benchmark-Registry.md`.
> Para visão arquitetural de providers, ver `docs/AI-Stack.md`.

---

## Image Engine

### FluxEngine — Dev

```yaml
id: flux-dev
version: "1.0.0"
engine: flux
model: dev
precision: fp8
license: research
license_url: "https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md"
sha256: ""
source: huggingface
source_repo: "Comfy-Org/flux1-dev"
download_url: "https://huggingface.co/Comfy-Org/flux1-dev/resolve/main/split_files/diffusion_models/flux1-dev-fp8.safetensors"
local_path: "ComfyUI/models/checkpoints/flux1-dev-fp8.safetensors"
file_size_gb: 17.0
workflow_version: 1
vram_min_gb: 12
status: active
since: "2025-07-13"
notes: "Non-commercial. Melhor qualidade para text-to-image. CFG 1.0, guidance 3.5, 20 steps."
```

### FluxEngine — Kontext Dev

```yaml
id: flux-kontext-dev
version: "1.0.0"
engine: flux
model: kontext
precision: fp8_scaled
license: research
license_url: "https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev/blob/main/LICENSE.md"
sha256: ""
source: huggingface
source_repo: "Comfy-Org/flux1-kontext-dev_ComfyUI"
download_url: "https://huggingface.co/Comfy-Org/flux1-kontext-dev_ComfyUI/resolve/main/split_files/diffusion_models/flux1-dev-kontext_fp8_scaled.safetensors"
local_path: "ComfyUI/models/diffusion_models/flux1-dev-kontext_fp8_scaled.safetensors"
file_size_gb: 12.0
workflow_version: 2
vram_min_gb: 12
status: active
since: "2025-07-13"
notes: "Non-commercial. Image editing com consistência facial nativa. Usa UNETLoader + DualCLIPLoader."
```

### FluxEngine — Schnell (backlog)

```yaml
id: flux-schnell
version: "1.0.0"
engine: flux
model: schnell
precision: fp8
license: open_source
license_url: "https://huggingface.co/black-forest-labs/FLUX.1-schnell/blob/main/LICENSE"
sha256: ""
source: huggingface
source_repo: "Comfy-Org/flux1-schnell"
download_url: ""
local_path: "ComfyUI/models/checkpoints/flux1-schnell-fp8.safetensors"
file_size_gb: 17.0
workflow_version: 1
vram_min_gb: 12
status: backlog
notes: "Apache 2.0. Alternativa comercial. 4 steps apenas. Geração rápida."
```

### SD 1.5 — Realistic Vision V6 (legacy)

```yaml
id: sd15-realistic-vision-v6
version: "6.0"
engine: sd15
model: realistic_vision_v6
precision: fp16
license: open_source
license_url: "https://huggingface.co/SG161222/Realistic_Vision_V6.0/blob/main/LICENSE.md"
sha256: ""
source: huggingface
source_repo: "SG161222/Realistic_Vision_V6.0"
download_url: ""
local_path: "ComfyUI/models/checkpoints/realistic_vision_v6.safetensors"
file_size_gb: 3.97
workflow_version: 0
vram_min_gb: 4
status: legacy
since: "2025-07-13"
notes: "CreativeML OpenRAIL-M. Usado apenas para testes rápidos. Não integrado ao backend."
```

---

## Text Encoders (auxiliares do FluxEngine)

### T5XXL FP8

```yaml
id: t5xxl-fp8
version: "1.0.0"
engine: flux
model: t5xxl
precision: fp8_e4m3fn_scaled
license: research
sha256: ""
source: huggingface
source_repo: "comfyanonymous/flux_text_encoders"
download_url: "https://huggingface.co/comfyanonymous/flux_text_encoders/resolve/main/t5xxl_fp8_e4m3fn_scaled.safetensors"
local_path: "ComfyUI/models/text_encoders/t5xxl_fp8_e4m3fn_scaled.safetensors"
file_size_gb: 5.0
workflow_version: 2
vram_min_gb: 0
status: active
since: "2025-07-13"
notes: "Text encoder para FLUX Kontext. Usado com DualCLIPLoader."
```

### CLIP-L

```yaml
id: clip-l
version: "1.0.0"
engine: flux
model: clip_l
precision: fp16
license: open_source
sha256: ""
source: huggingface
source_repo: "comfyanonymous/flux_text_encoders"
download_url: "https://huggingface.co/comfyanonymous/flux_text_encoders/resolve/main/clip_l.safetensors"
local_path: "ComfyUI/models/text_encoders/clip_l.safetensors"
file_size_gb: 0.23
workflow_version: 2
vram_min_gb: 0
status: active
since: "2025-07-13"
notes: "CLIP text encoder para FLUX Kontext. Usado com DualCLIPLoader."
```

---

## VAE (auxiliar do FluxEngine)

### AE (AutoEncoder)

```yaml
id: flux-vae-ae
version: "1.0.0"
engine: flux
model: ae
precision: fp16
license: research
sha256: ""
source: huggingface
source_repo: "Comfy-Org/Lumina_Image_2.0_Repackaged"
download_url: "https://huggingface.co/Comfy-Org/Lumina_Image_2.0_Repackaged/resolve/main/split_files/vae/ae.safetensors"
local_path: "ComfyUI/models/vae/ae.safetensors"
file_size_gb: 0.31
workflow_version: 2
vram_min_gb: 0
status: active
since: "2025-07-13"
notes: "VAE para FLUX Kontext. Encode/decode latent space."
```

---

## Video Engine (planejado)

### LivePortraitEngine

```yaml
id: liveportrait
version: "1.0.0"
engine: liveportrait
model: default
license: open_source
license_url: "https://github.com/KwaiVGI/LivePortrait/blob/main/LICENSE"
sha256: ""
source: github
source_repo: "KwaiVGI/LivePortrait"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 6
status: backlog
target_version: "v2.0"
notes: "Apache 2.0. Talking head — anima rosto a partir de áudio. 256px e 512px."
```

### LTXEngine

```yaml
id: ltx-video
version: "1.0.0"
engine: ltx
model: default
license: open_source
license_url: ""
sha256: ""
source: huggingface
source_repo: ""
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 12
status: backlog
target_version: "v2.5"
notes: "Apache 2.0. Image-to-video com movimento de cena completo. Compatível com 12GB VRAM."
```

### WanEngine

```yaml
id: wan-2.2
version: "2.2"
engine: wan
model: default
license: open_source
license_url: ""
sha256: ""
source: huggingface
source_repo: ""
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 16
status: backlog
target_version: "v3.0"
notes: "Apache 2.0. Alta qualidade image-to-video. Requer 16GB+ VRAM ou cloud GPU."
```

---

## Speech Engine (planejado)

### XTTSEngine

```yaml
id: xtts-v2
version: "2.0"
engine: xtts
model: v2
license: research
license_url: "https://coqui.ai/cpml"
sha256: ""
source: huggingface
source_repo: "coqui/XTTS-v2"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 4
status: backlog
target_version: "v2.0"
notes: "CPML non-commercial. Clone de voz com 6s de referência. Suporta PT-BR."
```

### ChatterboxEngine

```yaml
id: chatterbox
version: "1.0.0"
engine: chatterbox
model: default
license: open_source
license_url: "https://github.com/resemble-ai/chatterbox/blob/main/LICENSE"
sha256: ""
source: github
source_repo: "resemble-ai/chatterbox"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 8
status: backlog
target_version: "v2.0"
notes: "MIT. Melhor qualidade de voz. Alternativa comercial ao XTTS."
```

### KokoroEngine

```yaml
id: kokoro-82m
version: "0.1"
engine: kokoro
model: 82m
license: open_source
license_url: "https://huggingface.co/hexgrad/Kokoro-82M/blob/main/LICENSE"
sha256: ""
source: huggingface
source_repo: "hexgrad/Kokoro-82M"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 0
status: backlog
target_version: "v2.0"
notes: "Apache 2.0. Leve, roda em CPU. Fallback quando GPU não disponível."
```

---

## Lip Sync Engine (planejado)

### LatentSyncEngine

```yaml
id: latent-sync
version: "1.0.0"
engine: latent_sync
model: default
license: open_source
license_url: "https://github.com/bytedance/LatentSync/blob/main/LICENSE"
sha256: ""
source: github
source_repo: "bytedance/LatentSync"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 8
status: backlog
target_version: "v2.0"
notes: "Apache 2.0. Diffusion-based lip sync. Melhor qualidade."
```

### MuseTalkEngine

```yaml
id: muse-talk
version: "1.0.0"
engine: muse_talk
model: default
license: open_source
license_url: "https://github.com/TMElyralab/MuseTalk/blob/main/LICENSE"
sha256: ""
source: github
source_repo: "TMElyralab/MuseTalk"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 6
status: backlog
target_version: "v2.0"
notes: "MIT. Mais leve, quase real-time. Alternativa ao LatentSync."
```

---

## Upscale Engine (planejado)

### ESRGANEngine

```yaml
id: esrgan
version: "1.0.0"
engine: esrgan
model: default
license: open_source
license_url: "https://github.com/xinntao/ESRGAN/blob/master/LICENSE"
sha256: ""
source: github
source_repo: "xinntao/ESRGAN"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 2
status: backlog
target_version: "v1.5"
notes: "MIT. Leve e rápido (~2s). Upscale 2x/4x. Default para pós-processamento."
```

### SUPREngine

```yaml
id: supir
version: "1.0.0"
engine: supir
model: default
license: open_source
license_url: "https://github.com/JoseMFG/SUPIR/blob/main/LICENSE"
sha256: ""
source: github
source_repo: "JoseMFG/SUPIR"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 8
status: backlog
target_version: "backlog"
notes: "Apache 2.0. Upscale + restoration. Mais pesado (~30s). Alta qualidade."
```

---

## Face Enhancement (opcional)

### FaceDetailer

```yaml
id: facedetailer
version: "1.0.0"
engine: facedetailer
model: default
license: open_source
license_url: "https://github.com/ltdrdata/ComfyUI-Impact-Pack/blob/main/LICENSE"
sha256: ""
source: github
source_repo: "ltdrdata/ComfyUI-Impact-Pack"
download_url: ""
local_path: ""
workflow_version: 0
vram_min_gb: 4
status: backlog
target_version: "v1.5 (opcional)"
notes: "GPL-3.0. Apenas se FLUX degradar rostos após múltiplas edições com Kontext."
```

---

## LLM Engine

### Ollama — Dolphin 3.0 Abliterated (Llama 3.1 8B)

```yaml
id: ollama-dolphin3-abliterated
version: "8b"
engine: ollama
model: "huihui_ai/dolphin3-abliterated:8b"
license: open_source
license_url: "https://huggingface.co/huihui-ai/Dolphin3.0-Llama3.1-8B-abliterated"
sha256: ""
source: ollama
source_repo: "huihui-ai/Dolphin3.0-Llama3.1-8B-abliterated"
download_url: "ollama://huihui_ai/dolphin3-abliterated:8b"
local_path: ""
workflow_version: 0
vram_min_gb: 0
status: active
since: "2025-07-14"
notes: "Uncensored (abliterated), ~4.9GB, roda em CPU. Baseado em Dolphin 3.0 Llama 3.1 8B. Treinado para seguir instruções e gerar JSON válido. Usado para interpretar pedidos de geração de imagem E criar personagens via chat conversacional."
```

### Legacy: Ollama — Llama 3.2 Abliterate (3B)

```yaml
id: ollama-llama32-abliterate
version: "3b"
engine: ollama
model: "huihui_ai/llama3.2-abliterate:3b"
status: legacy
since: "2025-07-13"
notes: "Substituído por dolphin3-abliterated:8b. Modelo 3B tinha dificuldade em seguir instruções complexas e gerar JSON aninhado."
```

---

## Changelog

### 2025-07-14
- LLM trocado: llama3.2-abliterate:3b → dolphin3-abliterated:8b (melhor qualidade, sem censura)
- Modelos FLUX baixados e verificados: flux-dev (16.06GB), flux-kontext-dev (11.09GB), vae, clip-l, t5xxl-fp8
- Nova feature: chat de criação de personagem com IA (Ollama conversacional)

### 2025-07-13
- Criado Model Registry com todos os modelos ativos e planejados
- Modelos ativos: flux-dev, flux-kontext-dev, t5xxl-fp8, clip-l, flux-vae-ae, ollama-dolphin3-abliterated
- Modelo legacy: sd15-realistic-vision-v6 (testes apenas), ollama-llama32-abliterate (substituído)
