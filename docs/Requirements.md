# Requirements — AI Influencer Factory Framework

## Hardware Requirements

### Mínimo (Fase 1 - MVP Local)
| Componente | Especificação |
|---|---|
| **GPU** | NVIDIA RTX 3050 8GB (CUDA 12.6+) |
| **RAM** | 16GB |
| **Armazenamento** | 100GB SSD (para modelos e outputs) |
| **CPU** | i5/Ryzen 5 ou superior |

### Recomendado (Fase 2 - Produção)
| Componente | Especificação |
|---|---|
| **GPU** | NVIDIA RTX 3060 12GB ou superior |
| **RAM** | 32GB |
| **Armazenamento** | 300GB NVMe SSD |
| **CPU** | i7/Ryzen 7 ou superior |

### Cloud (Fase 3 - Escala)
| Componente | Especificação |
|---|---|
| **GPU** | RTX 4090 24GB (RunPod, Lambda Labs) |
| **Storage** | S3-compatible storage |

## Software Requirements

### Sistema Operacional
- Windows 10/11 (desenvolvimento inicial)
- Linux (Ubuntu 22.04+) para produção (opcional)

### Python
- Python 3.11+
- pip 23.0+

### CUDA
- CUDA 12.6+
- cuDNN 8.9+

### Dependências Principais

#### Core
```
python=3.11
pip>=23.0
pyyaml>=6.0
```

#### Database
```
sqlite3 (builtin)
psycopg2-binary>=2.9.0 (PostgreSQL migration)
alembic>=1.12.0 (migrations)
```

#### AI Engines
```
torch>=2.0.0 (CUDA 12.6)
diffusers>=0.24.0
transformers>=4.35.0
accelerate>=0.25.0
```

#### ComfyUI
```
comfyui (via git clone)
```

#### Voice Engine
```
# Chatterbox
# Kokoro
# Piper
# XTTS v2 (Coqui TTS)
```

#### Animation Engine
```
# LivePortrait
# Hallo2
# MuseTalk
```

#### Subtitle Engine
```
openai-whisper>=20231117
```

#### Video Composer
```
ffmpeg-python>=0.2.0
```

#### Orchestration
```
celery>=5.3.0 (Job Queue)
redis>=5.0.0 (Job Queue backend)
```

#### API
```
fastapi>=0.104.0
uvicorn>=0.24.0
pydantic>=2.5.0
python-multipart>=0.0.6
```

#### Authentication
```
python-jose[cryptography]>=3.3.0
passlib[bcrypt]>=1.7.4
```

#### Infrastructure
```
boto3>=1.29.0 (S3)
prometheus-client>=0.19.0 (Monitoring)
structlog>=23.2.0 (Logging)
```

## External Services (Opcionais)

### Fase 1 (Local)
- Nenhum

### Fase 2 (Produção)
- PostgreSQL (RDS ou self-hosted)
- Redis (ElastiCache ou self-hosted)

### Fase 3 (SaaS)
- S3-compatible storage (AWS S3, DigitalOcean Spaces)
- Cloud GPU (RunPod, Lambda Labs)
- Stripe (Billing)

## Network Requirements

### Local
- Conexão estável para download de modelos iniciais (~50GB)

### Cloud
- Largura de banda mínima: 100 Mbps
- Latência para API: < 100ms

## Security Requirements

### Local
- Firewall habilitado
- Antivírus atualizado

### Cloud
- HTTPS/TLS 1.3
- API keys em variáveis de ambiente
- Segredos em vault (AWS Secrets Manager, HashiCorp Vault)

## Licensing Requirements

### Modelos de IA
| Modelo | Licença | Uso Comercial |
|---|---|---|
| SD 1.5 | CreativeML Open RAIL-M | ✅ |
| SDXL | CreativeML Open RAIL-M | ✅ |
| FLUX | Apache 2.0 | ✅ |
| Chatterbox | MIT | ✅ |
| Kokoro | Apache 2.0 | ✅ |
| Piper | MIT/GPL | ✅ |
| XTTS v2 | CPML (não-comercial) | ❌ |
| LivePortrait | Apache 2.0 | ✅ |

### Framework
- MIT License

## Performance Requirements

### Fase 1 (Local)
- Geração de avatar: < 30s
- Geração de voz: < 10s
- Animação: < 60s
- Vídeo completo: < 2min

### Fase 2 (Produção)
- Geração em lote: 10 vídeos/hora
- Job Queue: processamento paralelo

### Fase 3 (SaaS)
- API response time: < 200ms (p95)
- Throughput: 100 jobs/hora por GPU

## Storage Requirements

### Local
- Modelos: 50GB (D:\AI\Models\)
- Assets: 20GB
- Outputs: 30GB
- Total: 100GB

### Cloud
- Modelos: 200GB (S3)
- Assets: 100GB
- Outputs: 500GB
- Total: 800GB

## Backup Requirements

### Local
- Backup diário de assets e outputs
- Backup semanal de database

### Cloud
- S3 versioning habilitado
- Database backups diários (7 dias retenção)
- Cross-region replication (opcional)

## Monitoring Requirements

### Local
- GPU monitoring (VRAM, temperatura, utilização)
- Disk space monitoring
- Job status tracking

### Cloud
- Prometheus metrics
- Grafana dashboards
- Alertas (PagerDuty, Slack)
- Log aggregation (ELK, CloudWatch)

## Scalability Requirements

### Horizontal
- Múltiplos GPU workers
- Job Queue distribuído
- Load balancing

### Vertical
- Migração RTX 3050 → RTX 3060 → RTX 4090
- Aumento de RAM
- Upgrade de storage

## Compliance Requirements

### GDPR (se aplicável)
- Consentimento de dados
- Direito ao esquecimento
- Exportação de dados

### LGPD (Brasil)
- Consentimento explícito
- Anonimização de dados pessoais
- Relatórios de impacto

## Development Requirements

### IDE
- VS Code ou PyCharm

### Version Control
- Git 2.34+
- GitHub ou GitLab

### Code Quality
- Black (formatting)
- Flake8 (linting)
- mypy (type checking)
- pytest (testing)

## Documentation Requirements

### Markdown
- Todos os documentos em Markdown
- Diagramas em Mermaid

### API Documentation
- OpenAPI 3.0 (Swagger)
- Auto-generated com FastAPI

## Testing Requirements

### Unit Tests
- Cobertura > 80%
- pytest

### Integration Tests
- Testes de engines
- Testes de database

### E2E Tests
- Testes de pipeline completo
- Playwright (se houver dashboard)

## Deployment Requirements

### Local
- Python venv
- systemd service (Linux) ou Task Scheduler (Windows)

### Cloud
- Docker containers
- Kubernetes (opcional)
- CI/CD (GitHub Actions, GitLab CI)
