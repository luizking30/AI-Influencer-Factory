# Vision — AI Influencer Factory

## Objetivo

Criar um framework modular para geração e gerenciamento de influenciadores virtuais com IA — 100% local, sem APIs pagas, evoluindo progressivamente de uso pessoal para SaaS.

## Problema que Resolvemos

Criar e manter uma influenciadora virtual exige:
- Conhecimento fragmentado de múltiplas ferramentas (ComfyUI, TTS, animação, edição)
- Pipeline manual e propenso a erros
- Dificuldade em manter consistência de identidade
- Impossibilidade de escalar para múltiplos personagens
- APIs pagas e censura em soluções existentes

## Solução

Um framework unificado que:

1. **Local-first** — funciona sem APIs pagas; nuvem é opcional
2. **Modular** — cada engine (imagem, voz, animação) é intercambiável
3. **Sem censura** — usuário decide o que gerar
4. **Documentado** — arquitetura completa permite qualquer desenvolvedor entender o sistema
5. **Escalável** — evolui de uso pessoal para SaaS multi-tenant sem reescrita

## Casos de Uso

### v1.0 — Uso Pessoal (atual)
- Criar uma influenciadora virtual (Luna)
- Gerar imagens consistentes via chat em linguagem natural
- Manter identidade facial entre gerações (FLUX.1 Kontext)

### v1.5 — Múltiplos Personagens
- Criar e gerenciar múltiplas personagens
- Editor de prompts visual
- Histórico e organização de assets

### v2.0 — Voice + Video
- Adicionar voz (TTS) e animação (LivePortrait)
- Gerar vídeos curtos para TikTok/Reels

### v3.0 — SaaS
- Multi-tenant (múltiplos usuários)
- Billing por consumo
- API para integrações
- Cloud GPU

## Princípios de Design

1. **Local-first** — funciona sem APIs pagas; nuvem é opcional
2. **Modular** — cada engine (imagem, voz, vídeo) é intercambiável via hierarquia Engine > Modelo. Trocar FLUX por SDXL é configuração, não refatoração
3. **Configuração central** — `.env` com defaults sensatos
4. **Data-driven** — todos os assets têm metadados no SQLite
5. **Progressivo** — v1.0 simples → v3.0 SaaS sem reescrita
6. **Sem censura** — usuário decide o que gerar
7. **Documentado** — arquitetura permite entender o sistema sem perguntar

## Stack Atual (v1.0)

| Componente | Tecnologia |
|-----------|-----------|
| Frontend | React + Vite + TailwindCSS |
| Backend | FastAPI + SQLModel + SQLite |
| Image Gen | ComfyUI + FLUX.1 Dev FP8 + FLUX.1 Kontext Dev FP8 |
| LLM | Ollama (llama3.2-abliterate:3b) |
| GPU | NVIDIA RTX 3060 12GB |

## Não-Scope (v1.0)

- Não inclui voz ou vídeo (v2.0)
- Não inclui autenticação (v3.0)
- Não inclui Job Queue (v3.0)
- Não inclui modelos de IA no repositório (ficam no ComfyUI)

## Success Metrics

- Tempo para gerar imagem: < 2min
- Consistência de identidade: mesma cara em todas as gerações
- Tempo para trocar engine (ex: FLUX → SDXL): < 1 hora (mudança de configuração no `.env`)
- Documentação completa: permite entender o sistema sem perguntar
- Zero custo operacional (sem APIs pagas)
