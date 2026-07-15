# Benchmark Registry — AI Influencer Factory

Desempenho e qualidade medidos por hardware e configuração. Este documento responde **"por que usamos o modelo X em vez de Y?"** com números, não memória ou preferência pessoal.

> Para inventário de modelos, ver `docs/Model-Registry.md`.
> Para visão arquitetural, ver `docs/AI-Stack.md`.

---

## Hardware Registry

| ID | GPU | VRAM | CPU | RAM | Status |
|----|-----|------|-----|-----|--------|
| rtx3060 | RTX 3060 | 12GB | — | — | ✅ Ativo (desenvolvimento) |
| rtx4070 | RTX 4070 | 12GB | — | — | 📋 Planejado |
| rtx4090 | RTX 4090 | 24GB | — | — | 📋 Planejado |
| rtx5070 | RTX 5070 | 12GB | — | — | 📋 Futuro |
| cloud-runpod | RunPod (cloud) | variável | — | — | 📋 v3.0 |
| cloud-lambda | Lambda Labs (cloud) | variável | — | — | 📋 v3.0 |
| cloud-vast | Vast.ai (cloud) | variável | — | — | 📋 v3.0 |

---

## Image Engine Benchmarks

### RTX 3060 12GB (hardware ativo)

| Engine | Model | Resolution | Steps | CFG | Guidance | Sampler | Scheduler | Seed | Tempo | VRAM | Quality (1-5) | Custo | Notas |
|--------|-------|-----------|-------|-----|----------|---------|-----------|------|-------|------|---------------|-------|-------|
| Flux | Dev FP8 | 1024×1024 | 20 | 1.0 | 3.5 | euler | simple | 12345 | ~30s | ~11GB | 5/5 | $0 (local) | Melhor qualidade. Default do projeto. |
| Flux | Kontext Dev FP8 | 1024×1024 | 20 | 1.0 | 3.5 | euler | simple | 12345 | ~30s | ~11GB | 5/5 | $0 (local) | Edição com consistência facial. |
| Flux | Schnell FP8 | 1024×1024 | 4 | 1.0 | 3.5 | euler | simple | 12345 | ~5s | ~11GB | 4/5 | $0 (local) | Apache 2.0. 4 steps apenas. |
| SD 1.5 | Realistic Vision V6 | 512×768 | 25 | 7.5 | — | euler | normal | 12345 | ~4s | ~4GB | 3/5 | $0 (local) | Legacy. Testes rápidos apenas. |

### RTX 4070 12GB (planejado)

| Engine | Model | Resolution | Steps | Tempo | VRAM | Quality (1-5) | Notas |
|--------|-------|-----------|-------|-------|------|---------------|-------|
| Flux | Dev FP8 | 1024×1024 | 20 | TBD | TBD | TBD | A medir |
| Flux | Kontext Dev FP8 | 1024×1024 | 20 | TBD | TBD | TBD | A medir |

### RTX 4090 24GB (planejado)

| Engine | Model | Resolution | Steps | Tempo | VRAM | Quality (1-5) | Notas |
|--------|-------|-----------|-------|-------|------|---------------|-------|
| Flux | Dev FP16 | 1024×1024 | 20 | TBD | TBD | TBD | Sem FP8, qualidade total |
| Flux | Dev FP16 | 2048×2048 | 30 | TBD | TBD | TBD | Resolução maior |

### Cloud — RunPod (planejado, v3.0)

| Engine | Model | Resolution | Steps | Tempo | VRAM | Quality (1-5) | Custo/h | Notas |
|--------|-------|-----------|-------|-------|------|---------------|---------|-------|
| Flux | Dev FP16 | 1024×1024 | 20 | TBD | TBD | TBD | ~$0.50 | A medir |
| Wan | 2.2 | 1024×1024 | — | TBD | TBD | TBD | ~$1.00 | Image-to-video |

---

## Video Engine Benchmarks

### RTX 3060 12GB

| Engine | Model | Tipo | Input | Output | Tempo | VRAM | Quality (1-5) | FPS | Custo | Notas |
|--------|-------|------|-------|--------|-------|------|---------------|-----|-------|-------|
| LivePortrait | — | Talking head | 512×512 | 256px video | TBD | ~6GB | TBD | TBD | $0 | A medir (v2.0) |
| LTX-Video | — | Image-to-video | 1024×1024 | 1024×576 video | TBD | ~12GB | TBD | TBD | $0 | A medir (v2.5) |

### RTX 4090 24GB / Cloud (planejado)

| Engine | Model | Tipo | Input | Output | Tempo | VRAM | Quality (1-5) | FPS | Custo/h | Notas |
|--------|-------|------|-------|--------|-------|------|---------------|-----|---------|-------|
| Wan | 2.2 | Image-to-video | 1024×1024 | 1024×576 video | TBD | ~16GB | TBD | TBD | ~$1.00 | A medir (v3.0) |
| HunyuanVideo | — | Image-to-video | 1024×1024 | 1024×576 video | TBD | ~16GB | TBD | TBD | ~$1.00 | A medir |

---

## Speech Engine Benchmarks

### RTX 3060 12GB / CPU

| Engine | Model | Texto | Voice Clone | Tempo | VRAM | Quality (1-5) | Custo | Notas |
|--------|-------|-------|-------------|-------|------|---------------|-------|-------|
| XTTS v2 | — | 100 chars | 6s ref | TBD | ~4GB | TBD | $0 | A medir (v2.0) |
| Chatterbox | — | 100 chars | sim | TBD | ~8GB | TBD | $0 | A medir (v2.0) |
| Kokoro | 82M | 100 chars | não | TBD | CPU | TBD | $0 | A medir (v2.0) |

---

## Lip Sync Engine Benchmarks

### RTX 3060 12GB

| Engine | Model | Video | Audio | Tempo | VRAM | Quality (1-5) | Custo | Notas |
|--------|-------|-------|-------|-------|------|---------------|-------|-------|
| LatentSync | — | 10s 512px | 10s | TBD | ~8GB | TBD | $0 | A medir (v2.0) |
| MuseTalk | — | 10s 512px | 10s | TBD | ~6GB | TBD | $0 | A medir (v2.0) |

---

## Upscale Engine Benchmarks

### RTX 3060 12GB

| Engine | Model | Input | Output | Scale | Tempo | VRAM | Quality (1-5) | Custo | Notas |
|--------|-------|-------|--------|-------|-------|------|---------------|-------|-------|
| ESRGAN | — | 1024×1024 | 4096×4096 | 4x | ~2s | ~2GB | 4/5 | $0 | Leve e rápido (v1.5) |
| SUPIR | — | 1024×1024 | 4096×4096 | 4x | ~30s | ~8GB | 5/5 | $0 | Alta qualidade (backlog) |

---

## LLM Engine Benchmarks

### CPU (sem GPU)

| Engine | Model | Input | Output | Tempo | VRAM | Quality (1-5) | Custo | Notas |
|--------|-------|-------|--------|-------|------|---------------|-------|-------|
| Ollama | llama3.2-abliterate:3b | ~200 tokens | ~100 tokens JSON | ~3s | 0 (CPU) | 4/5 | $0 | JSON estruturado. Default. |

---

## Decision Log

Registra **por que** cada modelo foi escolhido, com base nos benchmarks acima.

### FLUX Dev FP8 — escolhido como Image Engine default

**Data:** 2025-07-13
**Hardware:** RTX 3060 12GB
**Decisão:** Usar FLUX.1 Dev FP8 como modelo principal de text-to-image.

**Motivos:**
1. **Qualidade:** 5/5 — photorealistic, sem artefatos típicos do SD 1.5
2. **VRAM:** 11GB em FP8 — cabe na RTX 3060 12GB
3. **Tempo:** ~30s por imagem — aceitável para geração síncrona
4. **Sem censura:** FLUX não tem fine-tuning de safety
5. **Linguagem natural:** Prompts em frases completas, não tags
6. **Sem negative prompt:** Workflow mais simples

**Alternativas consideradas:**
- SD 1.5 Realistic Vision: mais rápido (4s) mas qualidade 3/5 e tem censura
- SDXL: qualidade 4/5 mas precisa de LoRA para consistência facial
- FLUX Schnell: Apache 2.0 (comercial) mas qualidade 4/5 em 4 steps

**Trade-off:** Licença non-commercial. Para SaaS, migrar para Schnell ou comprar licença Pro.

---

### FLUX Kontext Dev FP8 — escolhido para consistência facial

**Data:** 2025-07-13
**Hardware:** RTX 3060 12GB
**Decisão:** Usar FLUX.1 Kontext Dev FP8 para edição com consistência facial.

**Motivos:**
1. **Consistência nativa:** 5/5 — mantém identidade sem IP-Adapter/PuLID
2. **Simplicidade:** Sem dependências extras (InsightFace, IP-Adapter)
3. **VRAM:** 11GB em FP8 — cabe na RTX 3060
4. **Mesma família:** Mesmos text encoders e VAE do FLUX Dev

**Alternativas consideradas:**
- IP-Adapter + SD 1.5: requer InsightFace, menos consistente
- PuLID + SDXL: mais complexo, requer modelos adicionais
- LoRA treinada: exige dataset e tempo de treino

**Trade-off:** Licença non-commercial. Mesma solução de migração do Dev.

---

### Ollama llama3.2-abliterate:3b — escolhido como LLM

**Data:** 2025-07-13
**Hardware:** CPU
**Decisção:** Usar llama3.2-abliterate:3b via Ollama para interpretação de pedidos.

**Motivos:**
1. **Sem censura:** Versão abliterated — não recusa pedidos
2. **CPU:** Roda sem GPU (~2.2GB RAM)
3. **JSON:** format="json" força output estruturado
4. **Gratuito:** Local, sem APIs pagas
5. **Rápido:** ~3s para gerar JSON de cenário

**Alternativas consideradas:**
- llama3.2:3b (original): censura bloqueia alguns pedidos
- Mistral 7B: melhor qualidade mas mais pesado
- GPT-4 API: melhor qualidade mas pago e com censura

---

## Como Adicionar Benchmarks

Ao testar um novo modelo ou hardware, preencha:

1. **Hardware:** Qual GPU, VRAM, CPU
2. **Engine + Model:** Qual engine e modelo testado
3. **Parâmetros:** Steps, CFG, guidance, sampler, scheduler, seed, resolution
4. **Métricas:** Tempo (segundos), VRAM usada (GB), qualidade (1-5)
5. **Custo:** $0 se local, $/h se cloud
6. **Notas:** Observações relevantes

Adicione uma entrada na tabela correspondente e, se for uma decisão nova, registre no Decision Log.

---

## Changelog

### 2025-07-13
- Criado Benchmark Registry
- Benchmarks reais medidos no RTX 3060 12GB: FLUX Dev, Kontext, SD 1.5
- Demais benchmarks marcados como TBD (a medir quando modelos forem integrados)
- Decision Log iniciado com 3 decisões: FLUX Dev, FLUX Kontext, Ollama LLM
