# Roadmap — AI Influencer Factory

## Visão Geral

O projeto evolui em versões incrementais, cada uma adicionando funcionalidades sem reescrita.

## v1.0 — Image Generation MVP (atual)

**Objetivo:** Gerar imagens consistentes de personagens via chat, 100% local.

### Concluído
- [x] Backend FastAPI + SQLModel + SQLite
- [x] Frontend React + Vite + Tailwind (Dashboard, Chat, Galeria)
- [x] ComfyUI integration com FLUX.1 Dev FP8 (text-to-image)
- [x] ComfyUI integration com FLUX.1 Kontext Dev FP8 (image editing + consistência)
- [x] LLM local (Ollama dolphin3-abliterated:8b) para interpretação de pedidos
- [x] CRUD de personagens
- [x] Chat de criação de personagem com IA (conversacional via Ollama)
- [x] Galeria de assets
- [x] Configuração via `.env`
- [x] Scripts de início/parada (start.ps1 / stop.ps1)

### Pendente
- [ ] Testes automatizados (pytest)
- [ ] Testes E2E (Playwright)
- [ ] Documentação técnica finalizada (revisão de todas as docs)
- [ ] Imagem de referência inicial da Luna (FLUX.1 Dev → usar como ref no Kontext)
- [ ] Validação de consistência facial em múltiplas gerações

**Success Criteria:**
- Usuário digita pedido natural → imagem gerada em < 2min
- Consistência facial mantida com FLUX.1 Kontext
- Zero APIs pagas

---

## v1.5 — Melhorias de UX + Pós-Processamento

**Objetivo:** Refinar a experiência e adicionar flexibilidade.

### Upscale Provider
- [ ] Implementar `UpscaleProvider` (interface abstrata)
- [ ] Integrar ESRGAN (default — leve, ~2s por imagem)
- [ ] Upscale opcional pós-geração (configurável por usuário)
- [ ] Configuração: `UPSCALE_ENGINE=esrgan`

### Face Enhancement (opcional)
- [ ] FaceDetailer como provider opcional
- [ ] Habilitar apenas quando houver degradação facial real
- [ ] Não obrigatório — FLUX já gera rostos detalhados

### UX
- [ ] Múltiplos personagens com perfis customizados
- [ ] Editor de prompts visual no frontend
- [ ] Histórico de gerações com filtros e busca
- [ ] Exportação em diferentes resoluções (512, 768, 1024, 1536)
- [ ] Seed controlável pelo usuário
- [ ] Comparação side-by-side de gerações
- [ ] Favoritos / tags em assets
- [ ] Dark mode

---

## v2.0 — Voice + Video + Lip Sync

**Objetivo:** Adicionar voz, animação e sincronia labial para criar vídeos curtos.

> **Arquitetura baseada em providers.** Trocar de modelo é configuração, não refatoração.
> Ver `docs/AI-Stack.md` para detalhes completos.

### Speech Provider
- [ ] Implementar `SpeechProvider` (interface abstrata)
- [ ] Integrar XTTS v2 (default — clone de voz, 6s de referência)
- [ ] Integrar Chatterbox (alternativa — melhor qualidade, MIT)
- [ ] Integrar Kokoro-82M (fallback leve — CPU, sem GPU)
- [ ] Suporte PT-BR
- [ ] Preview de áudio no frontend
- [ ] Configuração: `SPEECH_ENGINE=xtts`

### Video Provider
- [ ] Implementar `VideoProvider` (interface abstrata)
- [ ] Default: LivePortrait (talking head, imagem + áudio = vídeo)
- [ ] Workflow ComfyUI para LivePortrait
- [ ] Suporte 256px e 512px
- [ ] Configuração: `VIDEO_ENGINE=liveportrait`

### Lip Sync Provider
- [ ] Implementar `LipSyncProvider` (interface abstrata)
- [ ] Default: LatentSync (melhor qualidade, diffusion-based)
- [ ] Alternativa: MuseTalk (mais leve, quase real-time)
- [ ] Configuração: `LIPSYNC_ENGINE=latent_sync`

### Video Composer
- [ ] Integrar FFmpeg
- [ ] Vídeo + legendas + música de fundo
- [ ] Formato 9:16 (1080×1920) para TikTok/Reels

**Success Criteria:**
- Texto → voz → vídeo falando em < 5min
- Sincronia labial aceitável
- Vídeo pronto para redes sociais

---

## v2.5 — Image-to-Video Provider

**Objetivo:** Adicionar movimento completo às cenas (não apenas talking head).

> O roadmap descreve **capacidades**, não modelos fixos. O modelo default pode mudar conforme a stack evolui.

### Video Provider — Image-to-Video
- [ ] Implementar capacidade de image-to-video no `VideoProvider`
- [ ] Default: LTX-Video (12GB VRAM compatível, Apache 2.0)
- [ ] Alternativas: Wan 2.2 (16GB+ VRAM), futuros modelos
- [ ] Workflow ComfyUI para image-to-video
- [ ] Configuração: `VIDEO_ENGINE=ltx` (ou `wan`, futuros)
- [ ] Comparação side-by-side: LivePortrait (talking head) vs image-to-video (cena completa)

**Success Criteria:**
- Imagem estática → vídeo com movimento em < 3min
- Movimento natural do cenário inteiro

---

## v3.0 — SaaS Multi-Tenant

**Objetivo:** Escalar para operação como SaaS.

### Infrastructure
- [ ] Migrar SQLite → PostgreSQL
- [ ] Implementar Job Queue (Redis + Celery/RQ)
- [ ] Migrar storage filesystem → S3-compatible
- [ ] Docker containers
- [ ] CI/CD (GitHub Actions)

### Auth & Multi-tenant
- [ ] JWT authentication
- [ ] Multi-tenant (organizações)
- [ ] Rate limiting
- [ ] API keys

### Business Layer
- [ ] Publisher (agendamento TikTok/YouTube)
- [ ] Analytics (métricas de engajamento)
- [ ] Billing (Stripe — créditos por consumo)
- [ ] Quality Control automatizado

### Orchestration
- [ ] Agent Layer (strategist, writer, prompt eng, QA, analytics, optimizer)
- [ ] GPU Worker Manager
- [ ] Cloud GPU (RunPod, Lambda Labs)
- [ ] Resource Monitor (Prometheus + Grafana)

**Success Criteria:**
- API response time: < 200ms (p95)
- Throughput: 100 jobs/hora por GPU
- Multi-tenant funcional
- Billing integrado

---

## Timeline Estimada

| Versão | Duração | Status |
|--------|---------|--------|
| v1.0 — Image MVP | 2-3 semanas | 🔄 Em desenvolvimento |
| v1.5 — UX + Upscale | 1-2 semanas | 📋 Planejado |
| v2.0 — Voice + Video + Lip Sync | 3-4 semanas | 📋 Planejado |
| v2.5 — Image-to-Video | 2-3 semanas | 📋 Planejado |
| v3.0 — SaaS | 2-3 meses | 📋 Planejado |

---

## Backlog (Não Prioritário)

- [ ] Suporte a múltiplos idiomas no LLM
- [ ] Treinamento de LoRAs customizadas (apenas se Kontext não mantiver detalhes fixos)
- [ ] FaceDetailer (apenas se FLUX degradar rostos após múltiplas edições)
- [ ] SUPIR (upscale de alta qualidade — mais pesado que ESRGAN)
- [ ] Wan 2.2 (image-to-video — requer 16GB+ VRAM ou cloud GPU)
- [ ] HunyuanVideo (alternativa ao Wan — mesmo requisito de VRAM)
- [ ] FLUX.1 Schnell (alternativa comercial, Apache 2.0, 4 steps)
- [ ] Integração com mais plataformas (Facebook, LinkedIn, X)
- [ ] Real-time generation (WebSocket)
- [ ] Mobile app
- [ ] Editor de vídeo visual no frontend
- [ ] Model registry dinâmico (troca de engine sem restart)

---

## Model Policy

O projeto classifica modelos por licença para evitar surpresas em futura migração comercial.

| Categoria | Descrição | SaaS? |
|-----------|-----------|-------|
| **Open Source** | Apache 2.0, MIT — uso livre | ✅ |
| **Commercial** | Licença comercial paga | ✅ Com licença |
| **Research Only** | Non-commercial — ok para projeto pessoal | ❌ |
| **Deprecated** | Substituído por modelo superior | ⚠️ Compatibilidade |

### Status Atual

| Modelo | Categoria | Observação |
|--------|-----------|------------|
| FLUX.1 Dev FP8 | Research Only | Non-commercial |
| FLUX.1 Kontext Dev FP8 | Research Only | Non-commercial |
| FLUX.1 Schnell | Open Source | Apache 2.0 — alternativa comercial |
| LivePortrait | Open Source | Apache 2.0 |
| LTX-Video | Open Source | Apache 2.0 |
| XTTS v2 | Research Only | CPML — non-commercial |
| Chatterbox | Open Source | MIT |
| Kokoro-82M | Open Source | Apache 2.0 |
| LatentSync | Open Source | Apache 2.0 |
| MuseTalk | Open Source | MIT |
| ESRGAN | Open Source | MIT |

### Migração Comercial (v3.0)

Se o projeto migrar para SaaS:
- **FLUX.1 Dev → FLUX.1 Schnell** (Apache 2.0) ou comprar licença Pro
- **XTTS v2 → Chatterbox** (MIT) ou Kokoro (Apache 2.0)
- Restante da stack já é Open Source

> Ver `docs/AI-Stack.md` para detalhes completos.
> Ver `docs/Model-Registry.md` para inventário de modelos versionados.
> Ver `docs/Benchmark-Registry.md` para desempenho medido por hardware.

---

## Métricas de Sucesso

### v1.0
- Imagem gerada em < 2min
- Consistência facial em múltiplas gerações
- Zero APIs pagas
- Documentação permite entender o sistema sem perguntar

### v2.0
- Vídeo completo em < 5min
- Sincronia labial aceitável
- Voz natural em PT-BR

### v3.0
- 10+ usuários beta
- 100+ vídeos gerados/mês
- API com 10+ endpoints
- Uptime > 99%
