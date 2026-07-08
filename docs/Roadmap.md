# Roadmap — AI Influencer Factory Framework

## Visão Geral

O projeto está dividido em 3 fases principais, cada uma com milestones claros e deliverables mensuráveis.

## Fase 1 — Documentação (1-2 dias)

**Objetivo:** Criar um documento de engenharia completo que permita qualquer desenvolvedor entender o sistema sem perguntar.

### Milestone 1.1: Documentação de Arquitetura
- [x] Vision.md
- [x] Architecture.md
- [x] Requirements.md
- [ ] Roadmap.md
- [ ] DatabaseDesign.md
- [ ] APIArchitecture.md
- [ ] AgentArchitecture.md
- [ ] Security.md

### Milestone 1.2: Documentação Operacional
- [ ] ModelRegistry.md
- [ ] CharacterBible.md
- [ ] PromptGuide.md
- [ ] WorkflowGuide.md
- [ ] Installation.md

### Milestone 1.3: Repositório GitHub
- [ ] Criar repositório AI-Influencer-Factory
- [ ] Fazer primeiro commit com documentação
- [ ] Criar README.md
- [ ] Configurar .gitignore (models/, outputs/)

**Deliverables:**
- 13 documentos de arquitetura
- Repositório GitHub com estrutura de pastas
- README.md completo

**Success Criteria:**
- Documentação permite entender o sistema sem perguntar
- Estrutura de pastas reflete arquitetura de 7 camadas

---

## Fase 2 — Implementação (2-3 semanas)

**Objetivo:** Implementar o MVP local funcional capaz de gerar vídeos completos.

### Milestone 2.1: Core Setup
- [ ] Setup do Environment (Python 3.11, venv, dependências)
- [ ] Implementar Configuration (config.yaml central)
- [ ] Implementar Database (SQLite inicial com multi-tenant schema)
- [ ] Criar migrations e seeds

### Milestone 2.2: Data Layer
- [ ] Implementar Model Registry (catálogo de modelos)
- [ ] Implementar Asset Registry (metadados de ativos)
- [ ] Implementar Character Bible (DNA da personagem)
- [ ] Implementar Prompt Library

### Milestone 2.3: AI Engines
- [ ] Instalar ComfyUI + SD 1.5
- [ ] Implementar Image Engine (SD 1.5 inicial)
- [ ] Implementar Voice Engine (Chatterbox/Kokoro/Piper/XTTS)
- [ ] Instalar Animation Engine (LivePortrait)
- [ ] Implementar Subtitle Engine (Whisper)
- [ ] Implementar Video Composer (FFmpeg)

### Milestone 2.4: Orchestration
- [ ] Implementar Workflow Engine (Pipeline Manager)
- [ ] Criar workflows ComfyUI documentados
- [ ] Implementar Script Generator (roteiros automatizados)

### Milestone 2.5: Integration
- [ ] Integrar engines em pipeline completo
- [ ] Implementar Quality Control (checklist antes de publicar)
- [ ] Implementar Benchmark (registro de performance)
- [ ] Testar pipeline end-to-end

**Deliverables:**
- Environment configurado
- Database funcional
- 5 engines implementadas
- Pipeline completo gerando vídeos
- Primeiro vídeo de demonstração

**Success Criteria:**
- Tempo para gerar primeiro vídeo: < 1 dia após setup
- Consistência de identidade: 100%
- Pipeline funcional sem erros

---

## Fase 3 — Escala (2-3 meses)

**Objetivo:** Escalar para operação como SaaS multi-tenant.

### Milestone 3.1: Orchestration Avançada
- [ ] Implementar Agent Layer (6 agentes)
- [ ] Implementar Job Queue (Redis/Celery/RabbitMQ/Temporal)
- [ ] Implementar GPU Worker Manager
- [ ] Implementar Resource Monitor

### Milestone 3.2: API & Dashboard
- [ ] Implementar API (application/ com FastAPI)
- [ ] Implementar Authentication (JWT, multi-tenant)
- [ ] Implementar Dashboard (React/Vue)
- [ ] Documentar API com OpenAPI/Swagger

### Milestone 3.3: Infrastructure
- [ ] Implementar Storage (Local → S3/Cloud)
- [ ] Implementar Logging (structlog)
- [ ] Implementar Monitoring (Prometheus + Grafana)
- [ ] Implementar Security (HTTPS, vault)

### Milestone 3.4: Business Layer
- [ ] Implementar Publisher Engine (agendamento TikTok/YouTube)
- [ ] Implementar Analytics (métricas de engajamento)
- [ ] Implementar Batch Generator (múltiplos vídeos)
- [ ] Implementar Billing (créditos, consumo, assinatura)

### Milestone 3.5: Production
- [ ] Implementar Docker containers
- [ ] Migrar SQLite → PostgreSQL
- [ ] Deploy em cloud (AWS/GCP)
- [ ] Implementar CI/CD (GitHub Actions)
- [ ] Implementar experiment tracking

**Deliverables:**
- API REST completa
- Dashboard funcional
- SaaS multi-tenant
- Billing implementado
- Deploy em produção

**Success Criteria:**
- API response time: < 200ms (p95)
- Throughput: 100 jobs/hora por GPU
- Multi-tenant funcional
- Billing integrado

---

## Timeline Estimada

| Fase | Duração | Início | Fim |
|---|---|---|---|
| Fase 1 — Documentação | 1-2 dias | Jul 2026 | Jul 2026 |
| Fase 2 — Implementação | 2-3 semanas | Jul 2026 | Ago 2026 |
| Fase 3 — Escala | 2-3 meses | Ago 2026 | Out 2026 |

---

## Milestones por Trimestre

### Q3 2026
- ✅ Fase 1 completa (documentação)
- ✅ Fase 2 completa (MVP local)
- 🎯 Primeiro vídeo gerado

### Q4 2026
- ✅ Milestone 3.1 (Orchestration Avançada)
- ✅ Milestone 3.2 (API & Dashboard)
- 🎯 API funcional

### Q1 2027
- ✅ Milestone 3.3 (Infrastructure)
- ✅ Milestone 3.4 (Business Layer)
- 🎯 SaaS MVP lançado

### Q2 2027
- ✅ Milestone 3.5 (Production)
- 🎯 Deploy em produção
- 🎯 Primeiros usuários

---

## Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Hardware insuficiente (8GB VRAM) | Alta | Alta | Começar com SD 1.5, migrar para FLUX quando RTX 3060 chegar |
| Dependências conflitantes | Média | Média | Ambiente virtual isolado para cada componente |
| Modelos grandes demais | Média | Alta | Models fora do repositório, D:\AI\Models\ |
| Licenças não-comerciais | Média | Alta | Verificar licenças antes de usar (XTTS v2) |
| Job Queue complexo | Baixa | Média | Começar sem Job Queue, adicionar na Fase 3 |
| API authentication complexo | Baixa | Média | Usar padrões JWT, bibliotecas maduras |

---

## Backlog (Não Prioritário)

- [ ] Suporte a múltiplos idiomas
- [ ] Editor de prompts visual
- [ ] Treinamento de LoRAs customizadas
- [ ] Integração com mais plataformas (Facebook, LinkedIn)
- [ ] Real-time generation (WebSocket)
- [ ] Mobile app

---

## Dependências Externas

| Dependência | Fase | Status |
|---|---|---|
| RTX 3060 12GB | Fase 2 | Planejado |
| PostgreSQL | Fase 3 | Planejado |
| Redis | Fase 3 | Planejado |
| S3 Storage | Fase 3 | Planejado |
| Cloud GPU | Fase 3 | Planejado |
| Stripe | Fase 3 | Planejado |

---

## Métricas de Sucesso

### Fase 1
- Documentação completa: 13 documentos
- Repositório criado e estruturado

### Fase 2
- Primeiro vídeo gerado
- Pipeline funcional
- 5 engines implementadas

### Fase 3
- API com 10+ endpoints
- Dashboard funcional
- 10 usuários beta
- 100 vídeos gerados/mês

---

## Próximos Passos Imediatos

1. Completar Roadmap.md
2. Criar DatabaseDesign.md
3. Criar APIArchitecture.md
4. Criar AgentArchitecture.md
5. Criar Security.md
6. Criar ModelRegistry.md
7. Criar CharacterBible.md
8. Criar PromptGuide.md
9. Criar WorkflowGuide.md
10. Criar Installation.md
11. Criar README.md
12. Commit no GitHub
