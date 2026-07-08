# Installation — AI Influencer Factory Framework

## Visão Geral

Guia passo a passo para instalação do ambiente local, desde Python até ComfyUI e engines de IA.

## Pré-requisitos

### Hardware
- GPU: NVIDIA RTX 3050 8GB (mínimo) ou RTX 3060 12GB (recomendado)
- RAM: 16GB (mínimo) ou 32GB (recomendado)
- Armazenamento: 100GB SSD livre
- CUDA: 12.6+

### Software
- Windows 10/11
- Python 3.11+
- Git
- CUDA 12.6+

## Passo 1: Instalar Python

### Windows

```powershell
# Baixar Python 3.11
# https://www.python.org/downloads/release/python-3110/

# Instalar com:
# - Add Python to PATH
# - pip
```

### Verificar Instalação

```powershell
python --version
# Python 3.11.0

pip --version
# pip 23.0.0
```

## Passo 2: Instalar CUDA

### Baixar CUDA 12.6

```
https://developer.nvidia.com/cuda-downloads
```

### Instalar

1. Baixar CUDA 12.6 para Windows
2. Executar instalador
3. Selecionar "Custom (Advanced)"
4. Marcar:
   - CUDA Toolkit
   - Visual Studio Integration
5. Instalar

### Verificar Instalação

```powershell
nvidia-smi
# Deve mostrar versão do driver e CUDA
```

## Passo 3: Criar Ambiente Virtual

### Criar Diretório do Projeto

```powershell
cd C:\Users\pc\CascadeProjects\AI-Influencer-Factory
```

### Criar venv

```powershell
python -m venv venv
```

### Ativar venv

```powershell
.\venv\Scripts\activate
```

## Passo 4: Instalar Dependências Python

### Criar requirements.txt

```txt
# Core
pyyaml>=6.0

# Database
psycopg2-binary>=2.9.0
alembic>=1.12.0

# AI Engines
torch>=2.0.0
diffusers>=0.24.0
transformers>=4.35.0
accelerate>=0.25.0

# Voice
openai-whisper>=20231117

# Video
ffmpeg-python>=0.2.0

# API (Fase 3)
fastapi>=0.104.0
uvicorn>=0.24.0
pydantic>=2.5.0
python-multipart>=0.0.6

# Authentication
python-jose[cryptography]>=3.3.0
passlib[bcrypt]>=1.7.4

# Infrastructure
boto3>=1.29.0
prometheus-client>=0.19.0
structlog>=23.2.0

# Orchestration (Fase 3)
celery>=5.3.0
redis>=5.0.0
```

### Instalar

```powershell
pip install -r requirements.txt
```

## Passo 5: Instalar PyTorch com CUDA

### Instalar PyTorch

```powershell
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu126
```

### Verificar Instalação

```python
python -c "import torch; print(torch.cuda.is_available())"
# Deve retornar True
```

## Passo 6: Instalar FFmpeg

### Baixar FFmpeg

```
https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip
```

### Instalar

1. Baixar e extrair
2. Adicionar `bin/` ao PATH
3. Verificar:

```powershell
ffmpeg -version
```

## Passo 7: Instalar ComfyUI

### Clonar ComfyUI

```powershell
cd D:\AI
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI
```

### Instalar Dependências do ComfyUI

```powershell
pip install -r requirements.txt
```

### Instalar ComfyUI Manager

```powershell
cd custom_nodes
git clone https://github.com/ltdrdata/ComfyUI-Manager.git
```

### Criar Diretório de Modelos

```powershell
cd D:\AI\ComfyUI
mkdir models
cd models
mkdir checkpoints
mkdir vae
mkdir lora
mkdir embeddings
mkdir ipadapter
mkdir ultralytics
```

## Passo 8: Baixar Modelos

### SD 1.5 Realistic Vision

```powershell
cd D:\AI\ComfyUI\models\checkpoints
# Baixar de HuggingFace
# https://huggingface.co/SG161222/Realistic_Vision_v6.0
```

### IP-Adapter FaceID

```powershell
cd D:\AI\ComfyUI\models\ipadapter
# Baixar de HuggingFace
# https://huggingface.co/h94/IP-Adapter
```

### LivePortrait

```powershell
cd D:\AI\ComfyUI\custom_nodes
git clone https://github.com/PowerHouseMan/ComfyUI-AdvancedLivePortrait.git
```

### Chatterbox

```powershell
cd D:\AI\Models\voice
mkdir chatterbox
cd chatterbox
# Baixar de HuggingFace
# https://huggingface.co/resemble-ai/chatterbox
```

### Whisper

```powershell
# Whisper é baixado automaticamente na primeira execução
python -c "import whisper; whisper.load_model('base')"
```

## Passo 9: Configurar Estrutura de Pastas

### Criar Diretórios

```powershell
cd C:\Users\pc\CascadeProjects\AI-Influencer-Factory

# Criar subdiretórios
cd assets
mkdir avatars
mkdir clothes
mkdir voices
mkdir backgrounds
mkdir logos

cd ..\outputs
mkdir images
mkdir audio
mkdir videos
mkdir subtitles
mkdir thumbnails

cd ..\workflows
mkdir v1
mkdir v2
mkdir experimental

cd ..\pipelines
mkdir gaming-review
mkdir daily-news
mkdir amazon
mkdir shopee
mkdir instagram
mkdir youtube

cd ..\prompts
mkdir avatar
mkdir scenes
mkdir lighting

cd ..\scripts
mkdir engines
mkdir agents
mkdir database
mkdir quality_control
mkdir benchmark

cd ..\database
mkdir migrations
mkdir seeds
mkdir repositories

cd ..\application
mkdir api
mkdir services
mkdir controllers
mkdir schemas
mkdir authentication

cd ..\storage
mkdir local

cd ..\compute
mkdir gpu_worker
mkdir worker_manager
mkdir resource_monitor

cd ..\infrastructure
mkdir logging
mkdir monitoring
mkdir security
```

## Passo 10: Criar Configuração

### Criar config.yaml

```yaml
# config/config.yaml

# Storage
storage:
  provider: local
  local_path: C:\Users\pc\CascadeProjects\AI-Influencer-Factory\storage\local
  s3_bucket: null  # Futuro

# Database
database:
  type: sqlite
  path: C:\Users\pc\CascadeProjects\AI-Influencer-Factory\database\ai_influencer_factory.db
  postgres_url: null  # Futuro

# Models
models:
  base_path: D:\AI\Models

# Image Engine
image_engine:
  type: sd15  # sd15, sdxl, flux
  checkpoint: D:\AI\Models\image\sd15\realistic_vision_v6.safetensors
  vae: D:\AI\Models\image\sd15\vae\vae-ft-mse-840000.safetensors
  ip_adapter: D:\AI\Models\image\sd15\ipadapter_faceid\

# Voice Engine
voice_engine:
  type: chatterbox  # chatterbox, kokoro, piper, xtts
  model_path: D:\AI\Models\voice\chatterbox\
  language: pt-BR

# Animation Engine
animation_engine:
  type: liveportrait  # liveportrait, hallo2, musetalk
  model_path: D:\AI\Models\animation\liveportrait\
  resolution: 256x256  # 256x256 ou 512x512

# Subtitle Engine
subtitle_engine:
  type: whisper
  model_size: base  # base, small, medium, large

# Video Composer
video_composer:
  output_resolution: 1080x1920
  output_format: mp4
  fps: 30

# API (Fase 3)
api:
  host: 0.0.0.0
  port: 8000
  debug: false

# JWT
jwt:
  secret_key: your-secret-key-here
  algorithm: HS256
  access_token_expire_minutes: 30
  refresh_token_expire_days: 7

# Logging
logging:
  level: INFO
  format: json
```

## Passo 11: Inicializar Database

### Criar Schema

```powershell
cd C:\Users\pc\CascadeProjects\AI-Influencer-Factory\database
python -c "from scripts.database.init_db import init_db; init_db()"
```

### Ou Manualmente (SQLite)

```powershell
python
```

```python
import sqlite3

conn = sqlite3.connect('ai_influencer_factory.db')
cursor = conn.cursor()

# Criar tabelas (ver DatabaseDesign.md)
cursor.execute('''
CREATE TABLE organizations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    plan TEXT DEFAULT 'free',
    credits INTEGER DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
''')

# ... outras tabelas

conn.commit()
conn.close()
```

## Passo 12: Testar Instalação

### Testar PyTorch

```python
python -c "import torch; print(f'CUDA available: {torch.cuda.is_available()}'); print(f'CUDA version: {torch.version.cuda}')"
```

### Testar ComfyUI

```powershell
cd D:\AI\ComfyUI
python main.py --listen 0.0.0.0 --port 8188
```

Acessar: `http://localhost:8188`

### Testar Whisper

```python
python -c "import whisper; model = whisper.load_model('base'); print('Whisper loaded successfully')"
```

### Testar FFmpeg

```powershell
ffmpeg -version
```

## Passo 13: Executar Primeiro Workflow

### Via ComfyUI

1. Abrir `http://localhost:8188`
2. Carregar workflow de `workflows/v1/avatar_generation_sd15.json`
3. Ajustar caminhos dos modelos
4. Executar

### Via Script (Fase 2)

```python
from scripts.pipeline.pipeline_manager import PipelineManager

pipeline = PipelineManager()
video = pipeline.generate_video(
    script="Você sabia que lojas como Shopee têm descontos exclusivos?",
    character=luna
)
print(f"Video gerado: {video}")
```

## Troubleshooting

### Erro: CUDA not available

**Solução:**
- Verificar instalação do CUDA
- Reinstalar PyTorch com suporte CUDA
- Verificar driver da GPU

### Erro: Out of memory

**Solução:**
- Reduzir batch size
- Usar modelo quantizado
- Reduzir resolução
- Fechar outros programas

### Erro: Module not found

**Solução:**
- Ativar venv
- Reinstalar dependências
- Verificar PATH

### Erro: ComfyUI não inicia

**Solução:**
- Verificar dependências do ComfyUI
- Atualizar ComfyUI
- Verificar logs

## Atualização de Modelos

### Quando Atualizar

- Novo modelo disponível
- Benchmark superior
- GPU upgrade (RTX 3050 → RTX 3060)

### Processo

1. Baixar novo modelo
2. Testar em `experiment_lab/`
3. Rodar benchmarks
4. Atualizar `config.yaml`
5. Atualizar `ModelRegistry.md`

## Próximos Passos

Após instalação:

1. Ler `docs/Vision.md`
2. Ler `docs/Architecture.md`
3. Definir Character Bible
4. Criar primeiro avatar
5. Testar pipeline completo

## Suporte

- Documentação: `docs/`
- Issues: GitHub
- Comunidade: Discord/Reddit

## Checklist de Instalação

- [ ] Python 3.11 instalado
- [ ] CUDA 12.6 instalado
- [ ] venv criado e ativado
- [ ] Dependências Python instaladas
- [ ] PyTorch com CUDA funcionando
- [ ] FFmpeg instalado
- [ ] ComfyUI instalado
- [ ] ComfyUI Manager instalado
- [ ] Modelos baixados
- [ ] Estrutura de pastas criada
- [ ] config.yaml criado
- [ ] Database inicializado
- [ ] ComfyUI acessível em localhost:8188
- [ ] Whisper funcionando
- [ ] FFmpeg funcionando
