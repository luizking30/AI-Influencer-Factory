# Architecture — AI Influencer Factory

## Visão Geral

Framework modular para criar influenciadores virtuais com IA. A v1.0 é local e single-user, focada em geração de imagens consistentes. A arquitetura evolui progressivamente para SaaS multi-tenant sem reescrita.

## v1.0 — Implementação Atual

### Stack

| Componente | Tecnologia | Função |
|-----------|-----------|--------|
| Frontend | React + Vite + TailwindCSS | Dashboard, chat, galeria |
| Backend | FastAPI + Uvicorn | API REST síncrona |
| Database | SQLite via SQLModel | Personagens, assets |
| Image Gen | ComfyUI + FLUX.1 Dev FP8 | Text-to-image do zero |
| Image Edit | ComfyUI + FLUX.1 Kontext Dev FP8 | Edição com consistência facial nativa |
| LLM | Ollama (dolphin3-abliterated:8b) | Interpretação de pedidos + criação de personagens via chat |
| Storage | Filesystem local | Imagens geradas em `data/assets/` |

### Diagrama

```
┌──────────────────────────────────────────────┐
│              Frontend (React)                  │
│   Dashboard / Chat / Galeria / Personagens     │
└──────────────────┬───────────────────────────┘
                   │ HTTP REST (Vite proxy)
┌──────────────────▼───────────────────────────┐
│              Backend (FastAPI)                  │
│                                                │
│  app/api/         Routers (characters, chat,   │
│                   assets, char-creator chat)    │
│  app/services/    LLM service, avatar generator│
│  app/core/        Config, prompts, ComfyUI     │
│  app/models/      SQLModel (Character, Asset)  │
│  app/db.py        SQLite engine                │
└──────┬───────────────────┬────────────────────┘
       │                   │
       ▼                   ▼
┌──────────────┐  ┌───────────────────────────┐
│    Ollama     │  │         ComfyUI             │
│  (LLM local)  │  │    (Image generation)       │
│               │  │                             │
│ Interpreta    │  │  FLUX.1 Dev FP8             │
│ pedido do     │  │  → text-to-image            │
│ usuário →     │  │                             │
│ JSON estrut.  │  │  FLUX.1 Kontext Dev FP8     │
│               │  │                             │
│ Cria person.  │  │                             │
│ via chat con. │  │                             │
│               │  │  → image editing + face     │
│               │  │    consistency (nativa)     │
└──────────────┘  └───────────────────────────┘
                          │
                  ┌───────▼────────┐
                  │   AI Models    │
                  │  (local files) │
                  └────────────────┘
```

### Fluxo de Dados

```
#### Fluxo: Geração de Imagem
1. Usuário digita no chat: "Luna na praia de biquíni"
2. Backend envia para Ollama LLM
3. LLM retorna JSON: { scenario, outfit, location, mood, pose }
4. Backend constrói prompt em linguagem natural (estilo FLUX)
5. Backend verifica se há imagem de referência do personagem:
   - SIM → build_flux_kontext_workflow() (edita mantendo identidade)
   - NÃO → build_flux_dev_workflow() (gera do zero)
6. Backend envia workflow JSON para ComfyUI via API
7. Backend aguarda conclusão (polling de history)
8. Backend baixa imagem gerada e salva em data/assets/
9. Backend registra asset no SQLite
10. Frontend exibe imagem na galeria

#### Fluxo: Criação de Personagem com IA
1. Usuário clica em "Criar com IA" no sidebar
2. Frontend abre ChatCreator — chat conversacional com Ollama
3. IA faz perguntas uma por vez (nome, idade, aparência, estilo, etc.)
4. Quando tem dados suficientes, IA retorna JSON com action: "create"
5. Frontend mostra card com dados + botões Confirmar/Ajustar
6. Usuário confirma → backend cria personagem no SQLite
7. Personagem aparece no sidebar e fica selecionado
```

### Decisões Arquiteturais v1.0

| Decisão | Motivo |
|---------|--------|
| SQLite | Zero instalação, suficiente para single-user local |
| Sem fila | Chamada síncrona ao ComfyUI. Fila entra no v2.0+ |
| Sem auth | Fora do escopo v1.0. Será adicionado no v3.0 (SaaS) |
| Ollama local | Gratuito, sem censura (dolphin3-abliterated), roda em CPU |
| FLUX.1 Dev FP8 | Melhor realismo compatível com 12GB VRAM |
| FLUX.1 Kontext | Consistência facial nativa sem IP-Adapter/PuLID |
| Sem negative prompt | FLUX não usa — guidance é controlado por FluxGuidance |
| Prompts em linguagem natural | FLUX prefere frases a tags separadas por vírgula |

### Estrutura de Pastas (Real)

```
AI-Influencer-Factory/
├── backend/
│   ├── app/
│   │   ├── api/                    # FastAPI routers
│   │   │   ├── characters.py       # CRUD + chat de criação com IA
│   │   │   ├── chat.py             # Endpoint de chat/geração
│   │   │   └── assets.py           # Listar/servir/deletar assets
│   │   ├── core/
│   │   │   ├── config.py           # Config centralizada (.env)
│   │   │   ├── prompts.py          # Prompts e cenários
│   │   │   ├── comfyui/
│   │   │   │   ├── client.py       # Cliente HTTP do ComfyUI
│   │   │   │   └── workflows.py    # Workflows FLUX Dev + Kontext
│   │   │   └── characters/
│   │   │       └── luna/
│   │   │           └── profile.py  # Perfil da Luna
│   │   ├── models/
│   │   │   ├── character.py        # SQLModel: Character
│   │   │   └── asset.py            # SQLModel: Asset
│   │   ├── services/
│   │   │   ├── llm.py              # Ollama client + prompt builder + character creator
│   │   │   └── avatar_generator.py # Orquestra LLM + ComfyUI
│   │   ├── db.py                   # SQLite engine + session
│   │   └── main.py                 # FastAPI app + CORS + routers
│   ├── tests/
│   ├── .env
│   ├── .env.example
│   ├── requirements.txt
│   └── quick_generate.py
├── frontend/
│   ├── src/
│   │   ├── api/index.js            # Cliente HTTP (fetch)
│   │   ├── components/
│   │   │   ├── CharacterList.jsx
│   │   │   ├── CharacterForm.jsx
│   │   │   ├── Chat.jsx
│   │   │   └── Gallery.jsx
│   │   ├── pages/Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── data/
│   ├── aif.db
│   └── assets/
├── docs/
└── .gitignore
```

## Workflows ComfyUI

### FLUX.1 Dev FP8 (Text-to-Image)

Gera imagem do zero, sem referência. Usa checkpoint FP8 (text encoders embutidos).

```
CheckpointLoaderSimple (flux1-dev-fp8.safetensors)
  ├── MODEL → KSampler
  ├── CLIP  → CLIPTextEncode (positive) → FluxGuidance → KSampler
  │        → CLIPTextEncode (negative, vazio) → KSampler
  └── VAE   → VAEDecode

EmptySD3LatentImage (1024×1024) → KSampler
KSampler (steps=20, cfg=1.0, euler, simple) → VAEDecode → SaveImage
```

### FLUX.1 Kontext Dev FP8 (Image Editing + Consistência)

Edita uma imagem existente mantendo a identidade do personagem. Não precisa de IP-Adapter nem PuLID.

```
UNETLoader (flux1-dev-kontext_fp8_scaled.safetensors, fp8_e4m3fn)
  → MODEL → KSampler

DualCLIPLoader (t5xxl_fp8 + clip_l, type=flux)
  → CLIP → CLIPTextEncode (positive) → FluxGuidance → KSampler
         → CLIPTextEncode (negative, vazio) → KSampler

VAELoader (ae.safetensors)
  → VAE → VAEEncode (pixels da imagem de ref) → KSampler
  → VAE → VAEDecode → SaveImage

LoadImage (ref) → VAEEncode → KSampler
KSampler (steps=20, cfg=1.0, euler, simple, denoise=1.0) → VAEDecode → SaveImage
```

### Parâmetros FLUX

| Parâmetro | Valor | Observação |
|-----------|-------|------------|
| CFG | 1.0 | FLUX não usa classifier-free guidance tradicional |
| Guidance | 3.5 | Controla aderência ao prompt (via FluxGuidance node) |
| Steps | 20 | Dev precisa 20+; Schnell precisa apenas 4 |
| Sampler | euler | Recomendado para FLUX |
| Scheduler | simple | Recomendado para FLUX |
| Resolution | 1024×1024 | Sweet spot do FLUX |
| Negative prompt | vazio | FLUX ignora negative prompt |

## Visão Futura — Evolução da Arquitetura

A arquitetura foi desenhada para evoluir progressivamente. A partir da v1.5+, o projeto adota uma **arquitetura baseada em providers** com hierarquia **Engine > Modelo**. Cada capacidade de IA é uma interface abstrata. Engines agrupam modelos da mesma família. Trocar de modelo é uma decisão de **configuração**, não de **refatoração**.

> Ver `docs/AI-Stack.md` para detalhes completos de cada engine, capability matrix e model versioning.
> Ver `docs/Model-Registry.md` para inventário de modelos versionados com checksum e licença.
> Ver `docs/Benchmark-Registry.md` para desempenho medido por hardware.

### AI Engines Layer (v1.5+)

```
┌─────────────────────────────────────────────────────────┐
│                  AI ENGINES LAYER                         │
│                                                           │
│  ImageProvider          VideoProvider                     │
│  ├── FluxEngine         ├── LivePortraitEngine            │
│  │   ├── Dev            ├── LTXEngine                     │
│  │   ├── Kontext        │   └── (image-to-video)          │
│  │   └── Schnell        └── WanEngine                     │
│  ├── SDXLEngine             └── (cloud, alta qualidade)   │
│  └── HiDreamEngine       (futuro)                         │
│                                                           │
│  SpeechProvider         LipSyncProvider    UpscaleProvider│
│  ├── XTTSEngine         ├── LatentSync     ├── ESRGAN      │
│  ├── ChatterboxEngine   └── MuseTalk       └── SUPIR      │
│  └── KokoroEngine                                         │
└─────────────────────────────────────────────────────────┘
```

### WorkflowRunner — Isolamento do Executor

O provider **não conhece ComfyUI diretamente**. Toda comunicação passa por um `WorkflowRunner`:

```
Provider (FluxEngine/Dev)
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
        pass

class ComfyUIRunner(WorkflowRunner):
    def run(self, workflow: dict, timeout: int = 300) -> dict:
        # POST /prompt → poll /history → fetch images
        ...
```

### Provider Interfaces — Hierarquia Engine > Modelo

```python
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

### Configuração

O `.env` define qual engine e modelo estão ativos. O factory carrega a implementação correta:

```env
# Engine + Modelo
IMAGE_ENGINE=flux
IMAGE_MODEL=dev              # dev | kontext | schnell
VIDEO_ENGINE=liveportrait     # liveportrait | ltx | wan
SPEECH_ENGINE=xtts            # xtts | chatterbox | kokoro
LIPSYNC_ENGINE=latent_sync    # latent_sync | muse_talk
UPSCALE_ENGINE=esrgan         # esrgan | supir

# Executor
WORKFLOW_RUNNER=comfyui      # comfyui | diffusers (futuro)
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

### v1.5 — UX + Pós-Processamento
- UpscaleProvider com ESRGAN (upscale opcional pós-geração)
- FaceDetailer como provider opcional (apenas se necessário)
- Múltiplos personagens com perfis customizados
- Editor de prompts visual no frontend
- Histórico de gerações com filtros
- Exportação em diferentes resoluções

### v2.0 — Voice + Video + Lip Sync
```
Backend adiciona:
  services/voice_generator.py     # SpeechProvider base + factory
  services/video_generator.py     # VideoProvider base + factory
  services/lipsync_generator.py   # LipSyncProvider base + factory
  core/comfyui/workflows_video.py # Workflows de vídeo/lip sync
  providers/                      # Engines concretas
  runners/                        # WorkflowRunner concretos

Novos engines (configuráveis via .env):
  Speech → XTTSEngine (default) | ChatterboxEngine | KokoroEngine
  Video → LivePortraitEngine (default) | LTXEngine | WanEngine
  LipSync → LatentSyncEngine (default) | MuseTalkEngine
  Video Composer → FFmpeg (vídeo + legendas + música)
```

### v2.5 — Image-to-Video
```
Video Provider adiciona capacidade de image-to-video:
  providers/video/ltx_engine.py    # LTXEngine (default, 12GB VRAM)
  providers/video/wan_engine.py    # WanEngine (cloud, 16GB+ VRAM)
  Configuração: VIDEO_ENGINE=ltx (ou wan, futuros)
```

### v3.0 — SaaS Multi-Tenant
```
Migrações:
  SQLite → PostgreSQL (multi-tenant)
  Síncrono → Job Queue (Redis + Celery/RQ)
  Filesystem → S3-compatible storage
  Sem auth → JWT + multi-tenant

Novas camadas:
  Orchestration → Agent Layer (6 agentes: strategist, writer, prompt eng, QA, analytics, optimizer)
  Business → Publisher (TikTok/YouTube), Analytics, Billing
  Infrastructure → Monitoring (Prometheus), Logging (structlog), Security
  Compute → GPU Worker Manager, Cloud GPU (RunPod)
```

### Diagrama Futuro (v3.0)

```
┌─────────────────────────────────────────────────────────┐
│                  APPLICATION LAYER                       │
│  ┌─────────┐  ┌──────────┐  ┌──────────────────────┐  │
│  │   API   │  │ Dashboard│  │   Authentication     │  │
│  └─────────┘  └──────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                   BUSINESS LAYER                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │Publisher │ │Analytics │ │  Quality │ │ Billing  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│               ORCHESTRATION LAYER                        │
│  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │Agent Layer  │ │Workflow Reg  │ │  Job Queue   │     │
│  └─────────────┘ └──────────────┘ └──────────────┘     │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  AI ENGINES LAYER                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │  Image   │ │  Video   │ │  Speech  │ │ LipSync  │  │
│  │ Engine   │ │ Engine   │ │ Engine   │ │ Engine   │  │
│  ├──────────┤ ├──────────┤ ├──────────┤ ├──────────┤  │
│  │Flux      │ │LivePortr │ │XTTS      │ │LatentSync│  │
│  │ ├Dev     │ │LTX       │ │Chatterbox│ │MuseTalk  │  │
│  │ ├Kontext │ │Wan       │ │Kokoro    │ │(futuro)  │  │
│  │ └Schnell │ │(futuro)  │ │(futuro)  │ │          │  │
│  │SDXL(fut) │ │          │ │          │ │          │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐                                            │
│  │ Upscale  │                                            │
│  │ Engine   │                                            │
│  ├──────────┤                                            │
│  │ESRGAN    │                                            │
│  │SUPIR     │                                            │
│  └──────────┘                                            │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    DATA LAYER                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │Model Registry│ │Asset Registry│ │Character Bible│    │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 COMPUTE LAYER                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │  GPU Worker  │ │Worker Manager│ │Resource Mon  │     │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│              INFRASTRUCTURE LAYER                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Storage  │ │  Logging │ │Monitoring│ │ Security │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Princípios de Design

1. **Local-first** — funciona sem APIs pagas; nuvem é opcional
2. **Modular** — cada engine é intercambiável via provider abstraction
3. **Provider-based** — trocar de modelo é configuração (`.env`), não refatoração
4. **Configuração central** — `.env` com defaults sensatos
5. **Data-driven** — todos os assets têm metadados no SQLite
6. **Progressivo** — v1.0 simples → v3.0 SaaS sem reescrita
7. **Sem censura** — usuário decide o que gerar
8. **Documentado** — arquitetura permite entender o sistema sem perguntar
9. **Model Policy consciente** — licenças rastreadas para futura migração comercial
