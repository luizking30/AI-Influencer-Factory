# Architecture — AI Influencer Factory Framework

## Visão Geral

O framework é organizado em 7 camadas, cada uma com responsabilidade clara e baixo acoplamento. Isso permite evolução independente — trocar um engine (ex: SD 1.5 → FLUX) não afeta o restante do sistema.

## 7 Camadas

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
│  │Publisher │ │Analytics │ │  Quality │ │ Benchmark│  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐                                           │
│  │ Billing  │                                           │
│  └──────────┘                                           │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│               ORCHESTRATION LAYER                        │
│  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │Agent Layer  │ │Workflow Reg  │ │Pipeline Mgr  │     │
│  └─────────────┘ └──────────────┘ └──────────────┘     │
│  ┌─────────────┐                                        │
│  │  Job Queue  │                                        │
│  └─────────────┘                                        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  AI ENGINES LAYER                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │  Image   │ │  Voice   │ │Animation │ │ Subtitle │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐                                           │
│  │  Video   │                                           │
│  └──────────┘                                           │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    DATA LAYER                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │Model Registry│ │Asset Registry│ │Character Bible│    │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
│  ┌──────────────┐                                        │
│  │Prompt Library│                                        │
│  └──────────────┘                                        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                   CORE LAYER                              │
│  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │Environment  │ │Configuration │ │  Database    │     │
│  └─────────────┘ └──────────────┘ └──────────────┘     │
│  ┌──────────────┐                                        │
│  │Version Ctrl  │                                        │
│  └──────────────┘                                        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 COMPUTE LAYER                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │  GPU Worker  │ │Worker Manager │ │Resource Mon  │     │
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

## CORE LAYER

### Environment
- Setup do ambiente Python
- Gerenciamento de dependências (requirements.txt)
- Variáveis de ambiente

### Configuration
- `config/config.yaml` central
- Sem caminhos hardcoded
- Configurações de engines, storage, database

### Database
- SQLite inicial (migração para PostgreSQL)
- Schema, migrations, seeds, repositories
- Multi-tenant desde o início

### Version Control
- Avatares: v1, v2, v3
- Workflows: v1, v2
- Prompts: v1, v15
- Controle de versões de tudo

## DATA LAYER

### Model Registry
- Catálogo de modelos (SD 1.5, SDXL, FLUX, Chatterbox, etc.)
- Metadados: versão, licença, hash, link, tamanho, VRAM, qualidade, compatibilidade

### Asset Registry
- Metadados de ativos (avatar, roupas, vozes, backgrounds)
- Cada ativo tem: nome, estilo, seed, modelo, LoRA, prompt, negative prompt, FaceID, data, tags
- Permite reproduzir qualquer resultado

### Character Bible
- DNA da personagem
- História, valores, personalidade, linguagem proibida, frases características, gestos, expressões favoritas, público-alvo, objetivo comercial

### Prompt Library
- Biblioteca de prompts testados
- Categorias: avatar, roupas, cenários, iluminação
- Prompts versionados

## AI ENGINES LAYER

### Image Engine (Abstrato)
- Implementações: SD 1.5, SDXL, FLUX
- Interface única independente da implementação
- Troca de engine sem mudar o restante

### Voice Engine (Abstrato)
- Implementações: Chatterbox, Kokoro, Piper, XTTS
- Interface única
- Testar todos e escolher o melhor para PT-BR

### Animation Engine (Abstrato)
- Implementações: LivePortrait, Hallo2, MuseTalk
- Interface única
- Imagem + áudio = vídeo falando

### Subtitle Engine (Abstrato)
- Implementação: Whisper
- Transcrição automática PT-BR
- Geração de arquivo .srt

### Video Composer (Abstrato)
- Implementação: FFmpeg
- Vídeo + legendas + música + logo
- Formato 9:16 (1080x1920)

## ORCHESTRATION LAYER

### Agent Layer
- Content Strategist Agent
- Script Writer Agent
- Prompt Engineer Agent
- Quality Reviewer Agent
- Analytics Agent
- Optimization Agent

### Workflow Registry
- Pipelines por tipo de conteúdo: gaming-review, daily-news, amazon, shopee, instagram, youtube
- Cada pipeline é um workflow

### Pipeline Manager
- Orquestração de workflows
- Coordena engines

### Job Queue
- Redis Queue / Celery / RabbitMQ / Temporal
- Fila de trabalhos: generate_avatar, generate_video, train_lora, publish_content

## COMPUTE LAYER

### GPU Worker
- Local Worker (RTX 3050 → RTX 3060)
- Cloud GPU Worker (RunPod, Lambda Labs)

### Worker Manager
- Gerencia workers disponíveis
- Distribui jobs

### Resource Monitor
- Monitoramento de GPU
- VRAM, FPS, tempo

## INFRASTRUCTURE LAYER

### Storage (Abstrato)
- Local Storage (inicial)
- S3 Compatible (futuro)
- Cloud Storage (futuro)
- Configuração em config.yaml

### Logging
- Logs estruturados
- Níveis: DEBUG, INFO, WARNING, ERROR

### Monitoring
- Métricas de performance
- Health checks

### Security
- Autenticação
- Autorização
- Criptografia

## BUSINESS LAYER

### Publisher
- Agendamento TikTok/YouTube
- Multi-plataforma

### Analytics
- Métricas de engajamento
- Performance de conteúdo

### Quality Control
- Checklist antes de publicar
- Olhos, mãos, sincronia, artefatos, áudio, legenda

### Benchmark
- Registro de performance de modelos
- Modelo, tempo, VRAM, FPS, qualidade, nota, comentários

### Billing
- Plano grátis
- Créditos de geração
- Consumo de GPU
- Assinatura

## APPLICATION LAYER

### API
- `application/api/` — endpoints REST
- `application/services/` — lógica de negócio
- `application/controllers/` — controladores
- `application/schemas/` — modelos de dados
- `application/authentication/` — autenticação

### Dashboard
- Interface web
- Gerenciamento de personagens, workflows, jobs

### Authentication
- Login, registro
- Multi-tenant

## Fluxo de Dados

```
Usuário solicita vídeo
  ↓
Application Layer (API)
  ↓
Business Layer (Quality Control, Benchmark)
  ↓
Orchestration Layer (Agent Layer → Workflow Registry → Pipeline Manager)
  ↓
Job Queue
  ↓
Compute Layer (Worker Manager → GPU Worker)
  ↓
AI Engines Layer (Image → Voice → Animation → Subtitle → Video)
  ↓
Data Layer (Asset Registry, Model Registry)
  ↓
Infrastructure Layer (Storage, Logging)
  ↓
Resultado: vídeo pronto
```

## Princípios de Design

1. **Abstração** — cada engine tem interface única
2. **Configuração central** — config.yaml
3. **Data-driven** — tudo tem metadados
4. **Versionamento** — controle de versões de tudo
5. **Multi-tenant** — desde o início
6. **Local-first** — funciona sem APIs pagas
7. **Escalável** — evolui para SaaS
