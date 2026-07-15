# AI Stack — AI Influencer Factory

## Filosofia

O projeto usa uma **arquitetura baseada em providers** com hierarquia **Engine > Modelo**. Cada capacidade de IA (imagem, vídeo, voz, lip sync, upscale) é uma interface abstrata. Engines agrupam modelos da mesma família. Trocar de modelo é uma decisão de **configuração**, não de **refatoração**.

```
ImageEngine
  └── FluxEngine
        ├── Dev          (text-to-image)
        ├── Kontext      (image editing + consistency)
        └── Schnell      (fast generation, commercial)
  └── SDXLEngine
        └── (futuro)
  └── HiDreamEngine
        └── (futuro)

VideoEngine
  └── LivePortraitEngine   (talking head)
  └── LTXEngine            (image-to-video)
  └── WanEngine            (high quality, cloud)

SpeechEngine
  └── XTTSEngine
  └── ChatterboxEngine
  └── KokoroEngine

LipSyncEngine
  └── LatentSyncEngine
  └── MuseTalkEngine

UpscaleEngine
  └── ESRGANEngine
  └── SUPREngine
```

O código chama a interface, nunca o modelo específico. O `.env` define qual engine e modelo estão ativos.

---

## Provider Architecture

### Hierarquia: Engine > Modelo

```
ImageProvider (interface)
  └── ImageEngine (abstract)
        └── FluxEngine (concrete engine)
              ├── FluxDevModel       → WorkflowRunner → ComfyUI
              ├── FluxKontextModel   → WorkflowRunner → ComfyUI
              └── FluxSchnellModel   → WorkflowRunner → ComfyUI
```

### WorkflowRunner — Isolamento do Executor

O provider **não conhece ComfyUI diretamente**. Toda comunicação passa por um `WorkflowRunner`:

```
Provider (FluxDevModel)
    ↓ constrói workflow JSON
WorkflowRunner (abstract)
    ↓ envia workflow + aguarda resultado
ComfyUIRunner (concrete)
    ↓ HTTP POST
ComfyUI API (127.0.0.1:8188)
```

Isso permite trocar ComfyUI por outro executor (Diffusers, vLLM, etc.) sem alterar os providers.

```python
class WorkflowRunner(ABC):
    @abstractmethod
    def run(self, workflow: dict, timeout: int = 300) -> dict:
        """Executa workflow e retorna outputs."""
        pass

class ComfyUIRunner(WorkflowRunner):
    def run(self, workflow: dict, timeout: int = 300) -> dict:
        # POST /prompt → poll /history → fetch images
        ...
```

### Estrutura de Pastas (futuro v2.0+)

```
backend/app/services/
├── image_generator.py          # ImageProvider base + factory
├── video_generator.py          # VideoProvider base + factory
├── voice_generator.py          # SpeechProvider base + factory
├── lipsync_generator.py        # LipSyncProvider base + factory
├── upscale_generator.py        # UpscaleProvider base + factory
├── workflow_runner.py          # WorkflowRunner base
├── providers/
│   ├── image/
│   │   ├── flux_engine.py      # FluxEngine (Dev, Kontext, Schnell)
│   │   ├── sdxl_engine.py      # SDXLEngine (futuro)
│   │   └── hidream_engine.py   # HiDreamEngine (futuro)
│   ├── video/
│   │   ├── liveportrait_engine.py
│   │   ├── ltx_engine.py
│   │   └── wan_engine.py
│   ├── speech/
│   │   ├── xtts_engine.py
│   │   ├── chatterbox_engine.py
│   │   └── kokoro_engine.py
│   ├── lipsync/
│   │   ├── latent_sync_engine.py
│   │   └── muse_talk_engine.py
│   └── upscale/
│       ├── esrgan_engine.py
│       └── supir_engine.py
└── runners/
    ├── comfyui_runner.py       # ComfyUIRunner (concrete)
    └── diffusers_runner.py     # DiffusersRunner (futuro)
```

### Configuração

```env
# .env — Engine + Modelo
IMAGE_ENGINE=flux
IMAGE_MODEL=dev              # dev | kontext | schnell
VIDEO_ENGINE=ltx             # liveportrait | ltx | wan
SPEECH_ENGINE=xtts           # xtts | chatterbox | kokoro
LIPSYNC_ENGINE=latent_sync   # latent_sync | muse_talk
UPSCALE_ENGINE=esrgan        # esrgan | supir

# Executor
WORKFLOW_RUNNER=comfyui      # comfyui | diffusers (futuro)
```

### Interface Base (exemplo)

```python
from abc import ABC, abstractmethod
from dataclasses import dataclass

@dataclass
class GenerationResult:
    file_path: str
    metadata: dict       # engine, model, version, tempo, parâmetros
    model_id: str        # ex: "flux-dev"
    model_version: str   # ex: "1.0.3"

class ImageProvider(ABC):
    @abstractmethod
    def generate(self, prompt: str, **kwargs) -> GenerationResult:
        pass

class ImageEngine(ImageProvider):
    """Base para engines de imagem (Flux, SDXL, etc.)."""
    runner: WorkflowRunner

class FluxEngine(ImageEngine):
    """Engine para modelos FLUX (Dev, Kontext, Schnell)."""
    def __init__(self, model: str = "dev", runner: WorkflowRunner = None):
        self.model = model
        self.runner = runner or get_workflow_runner()

class VideoProvider(ABC):
    @abstractmethod
    def generate(self, image_path: str, audio_path: str | None = None, **kwargs) -> GenerationResult:
        pass

class SpeechProvider(ABC):
    @abstractmethod
    def generate(self, text: str, voice_sample: str | None = None, **kwargs) -> GenerationResult:
        pass

class LipSyncProvider(ABC):
    @abstractmethod
    def generate(self, video_path: str, audio_path: str, **kwargs) -> GenerationResult:
        pass

class UpscaleProvider(ABC):
    @abstractmethod
    def upscale(self, image_path: str, scale: int = 2, **kwargs) -> GenerationResult:
        pass
```

### Factory (exemplo)

```python
def get_image_provider() -> ImageProvider:
    engine = settings.IMAGE_ENGINE       # "flux"
    model = settings.IMAGE_MODEL         # "dev"
    runner = get_workflow_runner()       # ComfyUIRunner

    if engine == "flux":
        from app.services.providers.image.flux_engine import FluxEngine
        return FluxEngine(model=model, runner=runner)

    raise ValueError(f"Unknown image engine: {engine}")

def get_workflow_runner() -> WorkflowRunner:
    runner = settings.WORKFLOW_RUNNER    # "comfyui"
    if runner == "comfyui":
        from app.services.runners.comfyui_runner import ComfyUIRunner
        return ComfyUIRunner()
    raise ValueError(f"Unknown workflow runner: {runner}")
```

---

## Capability Matrix

Ajuda a decidir qual engine/modelo usar para cada tarefa.

### Image Engines

| Capability | FLUX Dev | FLUX Kontext | FLUX Schnell | SDXL | HiDream |
|-----------|----------|-------------|-------------|------|---------|
| Text → Image | ✅ | ❌ | ✅ | ✅ | ✅ |
| Image → Image | ⚠️ limited | ✅ | ⚠️ limited | ✅ | ✅ |
| Character Consistency | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| Edit Existing | ❌ | ✅ | ❌ | ✅ | ✅ |
| Resolution 1024×1024 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Speed (< 10s) | ❌ ~30s | ❌ ~30s | ✅ ~5s | ✅ ~8s | ❌ ~40s |
| VRAM 12GB | ✅ FP8 | ✅ FP8 | ✅ FP8 | ✅ | ✅ |
| Negative Prompt | ❌ | ❌ | ❌ | ✅ | ✅ |
| Commercial License | ❌ | ❌ | ✅ Apache | ✅ | ✅ |

### Video Engines

| Capability | LivePortrait | LTX-Video | Wan 2.2 | HunyuanVideo |
|-----------|-------------|-----------|---------|-------------|
| Talking Head | ✅ | ❌ | ❌ | ❌ |
| Image → Video | ❌ | ✅ | ✅ | ✅ |
| Scene Movement | ❌ | ✅ | ✅ | ✅ |
| VRAM 12GB | ✅ 6GB | ✅ 12GB | ❌ 16GB+ | ❌ 16GB+ |
| Speed | Fast | Medium | Slow | Slow |
| Quality | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Commercial License | ✅ Apache | ✅ Apache | ✅ Apache | ✅ MIT |

### Speech Engines

| Capability | XTTS v2 | Chatterbox | Kokoro-82M |
|-----------|---------|-----------|-----------|
| Voice Cloning | ✅ 6s ref | ✅ | ❌ |
| PT-BR | ✅ | ✅ | ✅ |
| CPU Only | ⚠️ slow | ❌ | ✅ |
| VRAM 12GB | ✅ 4GB | ✅ 8GB | ✅ CPU |
| Quality | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Commercial License | ❌ CPML | ✅ MIT | ✅ Apache |

### Lip Sync Engines

| Capability | LatentSync | MuseTalk |
|-----------|-----------|---------|
| Quality | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Speed | Medium | Near real-time |
| VRAM 12GB | ✅ 8GB | ✅ 6GB |
| Commercial License | ✅ Apache | ✅ MIT |

### Upscale Engines

| Capability | ESRGAN | SUPIR |
|-----------|--------|-------|
| Upscale 2x/4x | ✅ | ✅ |
| Restoration | ❌ | ✅ |
| Speed | ~2s | ~30s |
| VRAM 12GB | ✅ 2GB | ✅ 8GB |
| Quality | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Commercial License | ✅ MIT | ✅ Apache |

---

## Model Versioning

Cada modelo é versionado com metadados completos. Quando um modelo muda no HuggingFace, sabemos exatamente qual versão o projeto utiliza.

### Formato

```yaml
id: flux-dev
version: "1.0.3"
engine: flux
model: dev
license: research
sha256: ""              # checksum do arquivo
source: huggingface
download_url: "https://huggingface.co/Comfy-Org/flux1-dev/resolve/main/split_files/diffusion_models/flux1-dev-fp8.safetensors"
workflow_version: 4     # versão do workflow que usa este modelo
vram_min_gb: 12
status: active           # active | backlog | deprecated | legacy
```

> Ver `docs/Model-Registry.md` para o inventário completo de todos os modelos versionados.
> Ver `docs/Benchmark-Registry.md` para desempenho medido por hardware.

---

## Model Policy

O projeto classifica modelos por licença para evitar surpresas em futura migração comercial.

### Categorias

| Categoria | Descrição | Pode usar em SaaS? |
|-----------|-----------|---------------------|
| **Open Source** | Licenças permissivas (Apache 2.0, MIT) | ✅ Sim |
| **Commercial** | Licença comercial paga | ✅ Com licença |
| **Research Only** | Uso acadêmico/não-comercial | ❌ Não sem licença |
| **Deprecated** | Substituído por modelo superior | ⚠️ Apenas compatibilidade |

### Status Atual

| Engine | Modelo | Categoria | Observação |
|--------|--------|-----------|------------|
| Flux | Dev FP8 | Research Only | Non-commercial — ok para projeto pessoal |
| Flux | Kontext Dev FP8 | Research Only | Non-commercial — ok para projeto pessoal |
| Flux | Schnell | Open Source | Apache 2.0 — alternativa comercial |
| LivePortrait | — | Open Source | Apache 2.0 |
| LTX | — | Open Source | Apache 2.0 |
| Wan | 2.2 | Open Source | Apache 2.0 |
| XTTS | v2 | Research Only | CPML — non-commercial |
| Chatterbox | — | Open Source | MIT |
| Kokoro | 82M | Open Source | Apache 2.0 |
| LatentSync | — | Open Source | Apache 2.0 |
| MuseTalk | — | Open Source | MIT |
| ESRGAN | — | Open Source | MIT |
| SUPIR | — | Open Source | Apache 2.0 |

### Migração Comercial (v3.0)

Se o projeto migrar para SaaS comercial:
- **FLUX Dev → FLUX Schnell** (Apache 2.0) ou comprar licença Pro
- **XTTS v2 → Chatterbox** (MIT) ou Kokoro (Apache 2.0)
- Restante da stack já é Open Source

---

## Prompts Recomendados

### FLUX Dev (text-to-image)

FLUX prefere **linguagem natural** — frases completas, não tags separadas por vírgula.

```
A 26-year-old Brazilian woman with long brown wavy hair and brown eyes,
warm smile, wearing a red bikini, on a sunny beach with palm trees
and blue ocean, golden hour lighting, photorealistic, highly detailed
```

### FLUX Kontext (image editing)

Descreva a **cena completa** incluindo a personagem. O Kontext mantém a identidade da imagem de referência.

```
The same woman, now wearing a black evening dress, standing in an
elegant restaurant with warm ambient lighting, confident pose
```

### Negative Prompt

FLUX **não usa** negative prompt. O campo existe no workflow mas fica vazio.
