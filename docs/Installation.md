# Installation — AI Influencer Factory

## Visão Geral

Guia passo a passo para configurar o ambiente local completo: Python, ComfyUI, modelos FLUX.1, Ollama, backend e frontend.

## Pré-requisitos

### Hardware

| Componente | Mínimo | Recomendado |
|-----------|--------|-------------|
| **GPU** | NVIDIA RTX 3060 12GB | RTX 4070 12GB+ |
| **RAM** | 16GB | 32GB |
| **Storage** | 50GB SSD (modelos) | 100GB NVMe SSD |
| **CPU** | i5/Ryzen 5 | i7/Ryzen 7 |

### Software

- Windows 10/11
- Python 3.11+
- Node.js 18+
- Git
- CUDA 12.6+
- NVIDIA Driver atualizado

## Passo 1: Instalar Python

Baixar de https://www.python.org/downloads/ (versão 3.11+).

**Importante:** Marcar "Add Python to PATH" durante a instalação.

```powershell
python --version  # Deve mostrar 3.11+
pip --version     # Deve mostrar pip 23+
```

## Passo 2: Verificar CUDA

```powershell
nvidia-smi
# Deve mostrar GPU, driver version e CUDA version
```

Se não aparecer, instalar CUDA Toolkit 12.6+ de https://developer.nvidia.com/cuda-downloads.

## Passo 3: Criar Ambiente Virtual Python

```powershell
python -m venv C:\AIF-venv
C:\AIF-venv\Scripts\activate
```

## Passo 4: Instalar ComfyUI

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer"
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI
pip install -r requirements.txt
```

### Instalar ComfyUI Manager (opcional, recomendado)

```powershell
cd custom_nodes
git clone https://github.com/ltdrdata/ComfyUI-Manager.git
```

## Passo 5: Baixar Modelos FLUX.1

Os modelos são baixados via `huggingface_hub` (mais confiável que download direto).

```powershell
pip install huggingface_hub
```

### FLUX.1 Dev FP8 (~17GB) — Text-to-Image

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\ComfyUI"
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('Comfy-Org/flux1-dev', 'flux1-dev-fp8.safetensors', local_dir='models/checkpoints')"
```

### FLUX.1 Kontext Dev FP8 (~12GB) — Image Editing + Consistência

```powershell
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('Comfy-Org/flux1-kontext-dev_ComfyUI', 'split_files/diffusion_models/flux1-dev-kontext_fp8_scaled.safetensors', local_dir='models/diffusion_models')"
```

### VAE (~320MB)

```powershell
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('ffxvs/vae-flux', 'ae.safetensors', local_dir='models/vae')"
```

### Text Encoders (~5GB total)

Necessários apenas para o FLUX.1 Kontext (o Dev FP8 já inclui).

```powershell
python -c "from huggingface_hub import hf_hub_download; hf_hub_download('comfyanonymous/flux_text_encoders', 'clip_l.safetensors', local_dir='models/text_encoders')"

python -c "from huggingface_hub import hf_hub_download; hf_hub_download('comfyanonymous/flux_text_encoders', 't5xxl_fp8_e4m3fn_scaled.safetensors', local_dir='models/text_encoders')"
```

### Estrutura Final de Modelos

```
ComfyUI/
└── models/
    ├── checkpoints/
    │   └── flux1-dev-fp8.safetensors          # ~17GB
    ├── diffusion_models/
    │   └── flux1-dev-kontext_fp8_scaled.safetensors  # ~12GB
    ├── vae/
    │   └── ae.safetensors                     # ~320MB
    └── text_encoders/
        ├── clip_l.safetensors                 # ~250MB
        └── t5xxl_fp8_e4m3fn_scaled.safetensors # ~5GB
```

## Passo 6: Instalar Ollama (LLM Local)

### Baixar e Instalar

1. Acessar https://ollama.com/download
2. Baixar versão Windows
3. Executar instalador

### Baixar Modelo

```powershell
ollama pull huihui_ai/dolphin3-abliterated:8b
```

Modelo uncensored (abliterated), ~4.9GB, roda em CPU. Baseado em Dolphin 3.0 Llama 3.1 8B — melhor qualidade que 3B, treinado para seguir instruções.

### Verificar

```powershell
ollama list
# Deve mostrar: huihui_ai/dolphin3-abliterated:8b

ollama run huihui_ai/dolphin3-abliterated:8b "Hello"
# Deve responder
```

## Passo 7: Configurar Backend

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\backend"

# Instalar dependências
pip install -r requirements.txt

# Configurar environment
copy .env.example .env
# Editar .env se necessário (paths, porta, etc.)
```

### Variáveis de Ambiente (.env)

| Variável | Default | Descrição |
|----------|---------|-----------|
| `OLLAMA_HOST` | http://localhost:11434 | URL do Ollama |
| `OLLAMA_MODEL` | huihui_ai/dolphin3-abliterated:8b | Modelo LLM (uncensored) |
| `COMFYUI_ADDRESS` | 127.0.0.1:8188 | Endereço do ComfyUI |
| `COMFYUI_INPUT_DIR` | .../ComfyUI/input | Pasta de input do ComfyUI |
| `FLUX_DEV_CHECKPOINT` | flux1-dev-fp8.safetensors | Arquivo do FLUX Dev |
| `FLUX_KONTEXT_MODEL` | flux1-dev-kontext_fp8_scaled.safetensors | Arquivo do FLUX Kontext |
| `FLUX_VAE` | ae.safetensors | Arquivo do VAE |
| `FLUX_CLIP_L` | clip_l.safetensors | Text encoder CLIP |
| `FLUX_T5XXL` | t5xxl_fp8_e4m3fn_scaled.safetensors | Text encoder T5XXL |
| `FLUX_GUIDANCE` | 3.5 | Guidance scale |
| `FLUX_STEPS` | 20 | Steps do sampler |
| `FLUX_WIDTH` | 1024 | Largura da imagem |
| `FLUX_HEIGHT` | 1024 | Altura da imagem |

## Passo 8: Configurar Frontend

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\frontend"
npm install
```

## Passo 9: Rodar o Sistema

### 1. Iniciar Ollama

```powershell
ollama serve
# Ou já roda como serviço do Windows
```

### 2. Iniciar ComfyUI

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\ComfyUI"
python main.py --listen 127.0.0.1 --port 8188
```

### 3. Iniciar Backend

```powershell
C:\AIF-venv\Scripts\activate
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\backend"
python -m uvicorn app.main:app --reload --port 8000
```

### 4. Iniciar Frontend

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\frontend"
npm run dev
```

### 5. Acessar

- **App**: http://localhost:5173
- **API docs (Swagger)**: http://localhost:8000/docs
- **ComfyUI**: http://localhost:8188

### Scripts de Início/Parada (Alternativo)

Em vez de iniciar cada serviço manualmente, use os scripts PowerShell:

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory"

# Iniciar todos os serviços em background
.\start.ps1

# Parar todos os serviços
.\stop.ps1
```

Os scripts verificam se os serviços já estão rodando antes de iniciar e abrem cada um em janelas minimizadas independentes.

## Teste Rápido

Para testar a geração de imagem sem o frontend:

```powershell
cd "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\backend"
python quick_generate.py
```

## Troubleshooting

### CUDA not available

```
python -c "import torch; print(torch.cuda.is_available())"
```

Se retornar `False`:
- Reinstalar PyTorch: `pip install torch --index-url https://download.pytorch.org/whl/cu126`
- Verificar driver NVIDIA
- Verificar instalação do CUDA

### Out of memory (VRAM)

- Fechar outros programas que usam GPU
- Reduzir resolução: `FLUX_WIDTH=768 FLUX_HEIGHT=768` no `.env`
- Reduzir steps: `FLUX_STEPS=15` no `.env`
- Usar FLUX.1 Schnell (4 steps) como alternativa mais leve

### ComfyUI não inicia

- Verificar se todas as dependências estão instaladas
- Verificar se a porta 8188 está livre
- Consultar logs do ComfyUI

### Ollama não responde

- Verificar se o serviço está rodando: `ollama serve`
- Verificar porta 11434
- Re-baixar modelo: `ollama pull huihui_ai/llama3.2-abliterate:3b`

### Erro: Model not found no ComfyUI

- Verificar se os arquivos estão nas pastas corretas
- Verificar nomes dos arquivos no `.env`
- Verificar se o ComfyUI escaneou a pasta (reiniciar ComfyUI)

### Download de modelo falha

- Usar `huggingface_hub` em vez de download direto (mais confiável)
- Verificar conexão com HuggingFace
- Tentar novamente (downloads grandes podem interromper)

## Checklist de Instalação

- [ ] Python 3.11+ instalado
- [ ] CUDA 12.6+ funcionando (`nvidia-smi`)
- [ ] Venv criado em `C:\AIF-venv`
- [ ] ComfyUI instalado e rodando em :8188
- [ ] FLUX.1 Dev FP8 baixado (~17GB)
- [ ] FLUX.1 Kontext Dev FP8 baixado (~12GB)
- [ ] VAE baixado (~320MB)
- [ ] Text encoders baixados (~5GB)
- [ ] Ollama instalado e modelo baixado
- [ ] Ollama acessível em localhost:11434
- [ ] Backend dependências instaladas
- [ ] `.env` configurado
- [ ] Frontend dependências instaladas (`npm install`)
- [ ] Backend rodando em :8000
- [ ] Frontend rodando em :5173
- [ ] App acessível e funcional
