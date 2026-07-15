# Workflow Guide — AI Influencer Factory

> **Nota:** A v1.0 atual usa **FLUX.1 Dev FP8** (text-to-image) e **FLUX.1 Kontext Dev FP8** (image editing com consistência facial nativa). Os workflows são definidos em código Python (`backend/app/core/comfyui/workflows.py`), não em arquivos JSON. Veja `Architecture.md` para detalhes.

## Visão Geral

Guia de workflows do ComfyUI para geração de imagens e consistência facial. Workflows são versionados e documentados para reprodutibilidade.

## Workflows v1.0 (Atuais — FLUX.1)

### Workflow 1: FLUX.1 Dev FP8 (Text-to-Image)

Gera imagem do zero, sem referência.

**Arquivo:** `backend/app/core/comfyui/workflows.py` → `build_flux_dev_workflow()`

**Nodes:**
```
1. CheckpointLoaderSimple (flux1-dev-fp8.safetensors)
2. CLIPTextEncode (positive prompt)
3. FluxGuidance (guidance=3.5)
4. CLIPTextEncode (negative, vazio)
5. EmptySD3LatentImage (1024×1024)
6. KSampler (steps=20, cfg=1.0, euler, simple)
7. VAEDecode
8. SaveImage
```

### Workflow 2: FLUX.1 Kontext Dev FP8 (Image Editing + Consistência)

Edita imagem existente mantendo identidade do personagem.

**Arquivo:** `backend/app/core/comfyui/workflows.py` → `build_flux_kontext_workflow()`

**Nodes:**
```
1. UNETLoader (flux1-dev-kontext_fp8_scaled.safetensors, fp8_e4m3fn)
2. DualCLIPLoader (t5xxl_fp8 + clip_l, type=flux)
3. VAELoader (ae.safetensors)
4. LoadImage (imagem de referência)
5. VAEEncode (converte ref para latent)
6. CLIPTextEncode (positive prompt)
7. FluxGuidance (guidance=3.5)
8. CLIPTextEncode (negative, vazio)
9. KSampler (steps=20, cfg=1.0, euler, simple, denoise=1.0)
10. VAEDecode
11. SaveImage
```

### Parâmetros FLUX

| Parâmetro | Valor |
|-----------|-------|
| CFG | 1.0 |
| Guidance | 3.5 |
| Steps | 20 |
| Sampler | euler |
| Scheduler | simple |
| Resolution | 1024×1024 |
| Negative | vazio |

## Workflows Futuros (Referência)

### Estrutura Planejada

```
backend/app/core/comfyui/
├── workflows.py           # Workflows atuais (FLUX Dev, FLUX Kontext)
├── workflows_live.py      # v2.0: LivePortrait (animação)
└── workflows_video.py     # v2.0: Video composer
```
## Workflows Futuros (v2.0+ — Referência)

> A partir da v2.0, os workflows passam por um `WorkflowRunner` — abstração que isola os providers do executor (ComfyUI). Ver `docs/AI-Stack.md` para detalhes.

### LivePortrait (Animação)
- Imagem + Áudio → Vídeo falando com sincronia labial
- Custom node: ComfyUI-AdvancedLivePortrait
- Resolução: 256px ou 512px
- Engine: `LivePortraitEngine` (config: `VIDEO_ENGINE=liveportrait`)

### XTTS / Chatterbox / Kokoro (Voz)
- Texto → Voz PT-BR com clonagem
- Engine: `XTTSEngine` (default) | `ChatterboxEngine` | `KokoroEngine` (config: `SPEECH_ENGINE=xtts`)

### LatentSync / MuseTalk (Lip Sync)
- Vídeo + Áudio → Vídeo com sincronia labial
- Engine: `LatentSyncEngine` (default) | `MuseTalkEngine` (config: `LIPSYNC_ENGINE=latent_sync`)

### LTX / Wan (Image-to-Video)
- Imagem estática → Vídeo com movimento de cena
- Engine: `LTXEngine` (default, 12GB) | `WanEngine` (cloud, 16GB+) (config: `VIDEO_ENGINE=ltx`)

### FFmpeg (Composição)
- Vídeo + Legendas + Música → Vídeo final 1080×1920

## Referência Rápida

| Workflow | Versão | Engine | Input | Output |
|---|---|---|---|---|
| Text-to-Image | v1.0 | FLUX.1 Dev FP8 | Prompt | Imagem PNG 1024×1024 |
| Image Editing | v1.0 | FLUX.1 Kontext FP8 | Prompt + Ref Image | Imagem PNG 1024×1024 |
| Animation | v2.0 | LivePortrait | Avatar + Áudio | Vídeo MP4 |
| Voice | v2.0 | XTTS / Chatterbox / Kokoro | Texto | Áudio WAV |
| Lip Sync | v2.0 | LatentSync / MuseTalk | Vídeo + Áudio | Vídeo MP4 |
| Image-to-Video | v2.5 | LTX / Wan | Imagem | Vídeo MP4 |
| Composition | v2.0 | FFmpeg | Vídeo + Áudio + Legendas | Vídeo MP4 1080×1920 |

## Melhores Práticas

### Reprodutibilidade
- Sempre fixar seed
- Documentar todos os parâmetros
- Salvar prompts usados

### Performance
- Usar resolução menor durante testes
- Ajustar steps conforme qualidade desejada
- Monitorar VRAM
- FLUX.1 Schnell (4 steps) como alternativa rápida

### Qualidade
- Iterar prompts em linguagem natural
- Ajustar guidance (3.5 é o default do FLUX)
- Validar consistência facial comparando com referência
