# AI Influencer Factory

> Framework modular para criar e gerenciar influenciadores virtuais com IA — 100% local, sem APIs pagas.

## Status

**v1.0 em desenvolvimento** — Geração de imagens com FLUX.1 Dev + Kontext, chat com LLM local, galeria de assets.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| **Frontend** | React + Vite + TailwindCSS |
| **Backend** | FastAPI + SQLModel + SQLite |
| **Image Generation** | ComfyUI + FLUX.1 Dev FP8 + FLUX.1 Kontext Dev FP8 |
| **LLM** | Ollama (dolphin3-abliterated:8b) — local, sem censura |
| **GPU** | NVIDIA RTX 3060 12GB |

## Estrutura do Projeto

```
AI-Influencer-Factory/
├── backend/
│   ├── app/
│   │   ├── api/              # FastAPI routers (characters, chat, assets)
│   │   ├── core/             # Config, prompts, ComfyUI integration
│   │   │   ├── comfyui/      # Client + workflows (FLUX Dev, FLUX Kontext)
│   │   │   └── characters/   # Character profiles (Luna)
│   │   ├── models/           # SQLModel models (Character, Asset)
│   │   ├── services/         # LLM service, avatar generator
│   │   ├── db.py             # SQLite engine
│   │   └── main.py           # FastAPI entrypoint
│   ├── tests/
│   ├── .env                  # Environment config
│   ├── .env.example
│   ├── requirements.txt
│   └── quick_generate.py     # Quick test script
├── frontend/
│   ├── src/
│   │   ├── api/              # API client
│   │   ├── components/       # Sidebar, CharacterForm, Chat, ChatCreator, Gallery
│   │   ├── pages/            # Dashboard
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── data/
│   ├── aif.db                # SQLite database
│   └── assets/               # Generated images
├── docs/                     # Engineering documentation
├── start.ps1                # Script: iniciar todos os serviços
├── stop.ps1                 # Script: parar todos os serviços
└── .gitignore
```

## Quick Start

### Pré-requisitos

- **GPU**: NVIDIA RTX 3060 12GB (mínimo)
- **RAM**: 16GB
- **Storage**: 50GB livres (modelos)
- **Python**: 3.11+
- **Node.js**: 18+
- **CUDA**: 12.6+

### 1. Instalar ComfyUI + Modelos

```powershell
# Clonar ComfyUI
cd "c:\Users\pc\CascadeProjects\ai influencer"
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI
pip install -r requirements.txt

# Baixar modelos (via huggingface_hub)
pip install huggingface_hub

# FLUX.1 Dev FP8 (~17GB) → models/checkpoints/
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('Comfy-Org/flux1-dev', 'flux1-dev-fp8.safetensors', local_dir='models/checkpoints')"

# FLUX.1 Kontext Dev FP8 (~12GB) → models/diffusion_models/
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('Comfy-Org/flux1-kontext-dev_ComfyUI', 'split_files/diffusion_models/flux1-dev-kontext_fp8_scaled.safetensors', local_dir='models/diffusion_models')"

# VAE (~320MB) → models/vae/
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('ffxvs/vae-flux', 'ae.safetensors', local_dir='models/vae')"

# Text encoders → models/text_encoders/
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('comfyanonymous/flux_text_encoders', 'clip_l.safetensors', local_dir='models/text_encoders')"
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('comfyanonymous/flux_text_encoders', 't5xxl_fp8_e4m3fn_scaled.safetensors', local_dir='models/text_encoders')"
```

### 2. Instalar Ollama (LLM Local)

```powershell
# Baixar de https://ollama.com/download
ollama pull huihui_ai/dolphin3-abliterated:8b
```

### 3. Backend

```powershell
# Criar venv
python -m venv C:\AIF-venv
C:\AIF-venv\Scripts\activate

# Instalar dependências
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\backend"
pip install -r requirements.txt

# Configurar .env
copy .env.example .env

# Rodar
python -m uvicorn app.main:app --reload
```

### 4. Frontend

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\frontend"
npm install
npm run dev
```

### 5. Acessar

- **App**: http://localhost:5173
- **API docs**: http://localhost:8000/docs
- **ComfyUI**: http://localhost:8188

## Como Funciona

```
Usuário digita no chat ("Luna na praia")
  ↓
Backend → Ollama LLM interpreta pedido
  ↓
LLM retorna JSON: { scenario, outfit, location, mood, pose }
  ↓
Backend constrói prompt em linguagem natural (estilo FLUX)
  ↓
Se há imagem de referência → FLUX.1 Kontext (edita mantendo identidade)
Se não há referência → FLUX.1 Dev (gera do zero)
  ↓
ComfyUI executa workflow via API
  ↓
Imagem salva em data/assets/ e registrada no SQLite
  ↓
Frontend exibe na galeria
```

## Modelos de IA

| Modelo | Função | Tamanho | VRAM | Licença |
|--------|--------|---------|------|---------|
| FLUX.1 Dev FP8 | Text-to-image | ~17GB | ~10GB | Non-Commercial |
| FLUX.1 Kontext Dev FP8 | Image editing + consistência facial | ~12GB | ~10GB | Non-Commercial |
| ae.safetensors (VAE) | Decoder latent → pixel | ~320MB | — | — |
| clip_l + t5xxl | Text encoders | ~5GB | — | — |
| llama3.2-abliterate:3b | LLM (interpretação de pedidos) | ~2.2GB | CPU | Llama Community |

## Documentação

- [Vision.md](docs/Vision.md) — Visão e objetivos
- [Architecture.md](docs/Architecture.md) — Arquitetura completa
- [AI-Stack.md](docs/AI-Stack.md) — Stack de IA com hierarquia Engine > Modelo
- [Model-Registry.md](docs/Model-Registry.md) — Inventário detalhado de modelos versionados
- [Benchmark-Registry.md](docs/Benchmark-Registry.md) — Desempenho medido por hardware
- [Requirements.md](docs/Requirements.md) — Requisitos de hardware/software
- [Roadmap.md](docs/Roadmap.md) — Fases e milestones
- [Installation.md](docs/Installation.md) — Guia de instalação detalhado
- [CharacterBible.md](docs/CharacterBible.md) — Definição de personagens
- [PromptGuide.md](docs/PromptGuide.md) — Guia de prompts
- [WorkflowGuide.md](docs/WorkflowGuide.md) — Workflows ComfyUI
- [DatabaseDesign.md](docs/DatabaseDesign.md) — Schema do banco
- [APIArchitecture.md](docs/APIArchitecture.md) — Design da API
- [AgentArchitecture.md](docs/AgentArchitecture.md) — Camada de agentes (futuro)
- [Security.md](docs/Security.md) — Segurança

## Roadmap

### v1.0 — Image Generation MVP (atual)
- [x] Backend FastAPI + SQLModel + SQLite
- [x] Frontend React + Chat + Galeria
- [x] ComfyUI integration com FLUX.1 Dev + Kontext
- [x] LLM local (Ollama) para interpretação de pedidos
- [ ] Testes automatizados
- [ ] Documentação finalizada

### v1.5 — UX + Upscale
- [ ] Múltiplos personagens
- [ ] Editor de prompts
- [ ] Upscale (ESRGAN)
- [ ] Exportação de imagens

### v2.0 — Voice + Video + Lip Sync
- [ ] Speech Engine (XTTS/Chatterbox/Kokoro)
- [ ] Video Engine (LivePortrait)
- [ ] Lip Sync Engine (LatentSync/MuseTalk)
- [ ] Video Composer (FFmpeg)

### v2.5 — Image-to-Video
- [ ] Video Engine — image-to-video (LTX/Wan)

### v3.0 — SaaS
- [ ] Multi-tenant
- [ ] Job Queue (Redis/Celery)
- [ ] Cloud GPU
- [ ] Billing

## Licença

MIT — Veja [LICENSE](LICENSE) para detalhes.

## Acknowledgments

- [ComfyUI](https://github.com/comfyanonymous/ComfyUI) — Node-based UI para image generation
- [FLUX.1](https://blackforestlabs.ai/) — Modelos de image generation
- [Ollama](https://ollama.com/) — LLM local
- [FastAPI](https://fastapi.tiangolo.com/) — Backend framework
- [React](https://react.dev/) — Frontend framework
