# Prompt Guide — AI Influencer Factory

> **Nota:** A v1.0 atual usa **FLUX.1 Dev + Kontext** com **prompts em linguagem natural** (não tags separadas por vírgula) e **sem negative prompt**. As seções abaixo descrevem both o estilo FLUX atual e a referência futura para outros modelos.

## Visão Geral

Guia de padrões e convenções para prompts de IA, garantindo consistência e qualidade na geração de imagens.

## Prompts FLUX (v1.0 — Atual)

### Estilo

FLUX.1 prefere **linguagem natural descritiva** em vez de tags separadas por vírgula. Não usa negative prompt.

### Estrutura

```
[Descrição da pessoa] [ação/pose] [ambiente/cenário] [estilo fotográfico] [detalhes técnicos]
```

### Exemplo: Luna na praia

```
A young Brazilian woman with long brown wavy hair and brown eyes, smiling warmly,
wearing a red bikini, standing on a tropical beach at golden hour with palm trees
in the background, photorealistic photography, natural lighting, highly detailed,
shot on a Canon EOS R5 with a 50mm lens
```

### Diferenças vs SD 1.5

| Aspecto | SD 1.5 (antigo) | FLUX.1 (atual) |
|---------|-----------------|----------------|
| Estilo | Tags separadas por vírgula | Linguagem natural |
| Negative prompt | Necessário | Não usado |
| CFG | 7-12 | 1.0 |
| Guidance | N/A | 3.5 (via FluxGuidance) |
| Resolução | 512×768 | 1024×1024 |
| Steps | 25-30 | 20 |

## Categorias de Prompts

### 1. Avatar Prompts

#### Estrutura Base

```
[Gender] [Age] [Nationality] [Appearance]
[Expression] [Pose] [Outfit]
[Background] [Lighting] [Style]
```

#### Exemplo: Luna (Avatar Base)

```
A 26-year-old Brazilian woman with long brown wavy hair and brown eyes,
smiling warmly at the camera,
wearing casual gamer clothing (blue hoodie, black pants),
in a modern gaming setup with RGB lighting and multiple monitors,
photorealistic, 8K, cinematic lighting, soft shadows,
highly detailed face, natural skin texture
```

#### Exemplo: Luna (Variação Gamer)

```
A 26-year-old Brazilian woman with long brown wavy hair and brown eyes,
excited expression, pointing at a product on screen,
wearing casual gamer clothing (blue hoodie, black pants),
in a modern gaming setup with RGB lighting and neon accents,
photorealistic, 8K, dynamic lighting, vibrant colors,
highly detailed face, natural skin texture
```

#### Exemplo: Luna (Variação Casual)

```
A 26-year-old Brazilian woman with long brown wavy hair and brown eyes,
friendly smile, relaxed pose,
wearing casual clothing (white t-shirt, jeans),
in a bright minimalist living room with large windows,
photorealistic, 8K, natural daylight, soft shadows,
highly detailed face, natural skin texture
```

### 2. Scene Prompts

#### Estrutura Base

```
[Location] + [Time of Day] + [Lighting] + [Atmosphere] + [Details]
```

#### Exemplo: Setup Gamer

```
Modern gaming room with RGB lighting,
night time, neon blue and purple lights,
cyberpunk atmosphere,
multiple monitors, mechanical keyboard, gaming mouse,
posters on walls, cable management, clean desk
```

#### Exemplo: Escritório Minimalista

```
Minimalist home office with large windows,
day time, natural daylight,
clean and bright atmosphere,
white desk, ergonomic chair, potted plants,
wooden floor, soft shadows
```

#### Exemplo: Loja de Informática

```
Modern computer store with product displays,
day time, bright LED lighting,
professional atmosphere,
shelves with graphics cards, monitors, peripherals,
glass cases, blue accent lighting
```

### 3. Clothing Prompts

#### Estrutura Base

```
[Type] + [Color] + [Style] + [Accessories] + [Fit]
```

#### Exemplo: Gamer Outfit

```
Casual gamer outfit,
blue oversized hoodie with tech branding,
black cargo pants,
wearing gaming headphones around neck,
black smartwatch on left wrist,
relaxed fit, comfortable
```

#### Exemplo: Casual Outfit

```
Casual everyday outfit,
white cotton t-shirt,
blue jeans,
minimalist silver necklace,
black sneakers,
relaxed fit, natural
```

#### Exemplo: Professional Outfit

```
Professional tech reviewer outfit,
dark blue blazer,
white button-down shirt,
black dress pants,
minimalist watch,
smart casual fit, polished
```

### 4. Lighting Prompts

#### Estrutura Base

```
[Type] + [Direction] + [Intensity] + [Color] + [Effect]
```

#### Exemplo: RGB Lighting

```
RGB neon lighting,
front and back lighting,
medium intensity,
blue and purple colors,
cyberpunk glow effect
```

#### Exemplo: Natural Daylight

```
Natural daylight from large windows,
soft diffuse lighting,
medium intensity,
warm white color temperature,
natural shadows
```

#### Exemplo: Studio Lighting

```
Professional studio lighting,
three-point lighting setup,
high intensity,
neutral white color temperature,
soft shadows, professional look
```

### 5. Expression Prompts

#### Estrutura Base

```
[Emotion] + [Intensity] + [Micro-expressions] + [Eye Contact]
```

#### Exemplo: Happy/Energetic

```
Happy and energetic expression,
big genuine smile,
slightly raised eyebrows,
direct eye contact with camera,
warm and welcoming
```

#### Exemplo: Focused/Professional

```
Focused and professional expression,
slight smile,
neutral eyebrows,
direct eye contact,
confident and knowledgeable
```

#### Exemplo: Excited/Enthusiastic

```
Excited and enthusiastic expression,
wide smile, slightly open mouth,
raised eyebrows,
direct eye contact,
high energy
```

## Negative Prompts

> **Importante:** FLUX.1 **não usa negative prompt**. O campo existe no workflow mas fica vazio. As seções abaixo são **referência para SD 1.5/SDXL futuros** apenas.

### Universal Negative Prompt (SD 1.5/SDXL apenas)

```
ugly, blurry, low quality, distorted, deformed,
bad anatomy, bad hands, missing fingers, extra fingers,
bad eyes, crossed eyes, asymmetrical face,
watermark, signature, text, logo,
nsfw, nudity, sexual content
```

### Específico por Categoria

#### Avatar (SD 1.5/SDXL apenas)

```
ugly, blurry, low quality, distorted face,
bad anatomy, bad hands, missing fingers,
bad eyes, crossed eyes, asymmetrical face,
old, wrinkles, overweight
```

#### Scene (SD 1.5/SDXL apenas)

```
cluttered, messy, dirty, dark, underexposed,
overexposed, harsh shadows, noise, grain
```

#### Clothing (SD 1.5/SDXL apenas)

```
wrinkled, ill-fitting, transparent, inappropriate,
logos, text, patterns that clash
```

## Parâmetros Técnicos

### SD 1.5

```
--cfg 7.5
--steps 30
--sampler euler_a
--seed [random]
--width 512
--height 768 (portrait) / 512 (square)
```

### SDXL

```
--cfg 7.0
--steps 40
--sampler dpmsolver++
--seed [random]
--width 1024
--height 1024
```

### FLUX

```
--cfg 1.0
--steps 20
--sampler euler
--scheduler simple
--seed [random]
--width 1024
--height 1024
--guidance 3.5
```

## Convenções de Nomenclatura

### Arquivos de Prompt

```
prompts/
├── avatar/
│   ├── luna_base_v1.0.md
│   ├── luna_gamer_v1.0.md
│   └── luna_casual_v1.0.md
├── scenes/
│   ├── gaming_setup_v1.0.md
│   ├── minimalist_office_v1.0.md
│   └── computer_store_v1.0.md
└── lighting/
    ├── rgb_neon_v1.0.md
    ├── natural_daylight_v1.0.md
    └── studio_lighting_v1.0.md
```

### Versionamento

```
[character]_[variant]_v[major].[minor].md
```

Exemplo: `luna_gamer_v1.0.md`

## Integração com Character Bible

### Mapeamento

| Character Bible | Prompt Component |
|---|---|
| appearance | Subject description |
| style | Clothing and accessories |
| voice_profile | Not applicable (image only) |
| gestures | Pose and action |
| expressions | Expression |
| target_audience | Style and tone |

### Exemplo de Integração

```python
# scripts/agents/prompt_engineer_agent.py
class PromptEngineerAgent(BaseAgent):
    def generate_avatar_prompt(self, character: CharacterBible, variant: str) -> str:
        base = f"""
        A {character.age}-year-old {character.nationality} {character.gender}
        with {character.appearance['hair']} and {character.appearance['eyes']},
        """
        
        if variant == "gamer":
            base += f"""
            wearing {character.style['clothing_style']} ({', '.join(character.style['colors'])}),
            in a modern gaming setup with RGB lighting,
            """
        elif variant == "casual":
            base += f"""
            wearing casual clothing,
            in a bright minimalist living room,
            """
        
        base += """
        photorealistic, 8K, cinematic lighting, highly detailed face
        """
        
        return base.strip()
```

## Padrões de Qualidade

### Checklist de Prompt

- [ ] Descrição clara do subject
- [ ] Contexto definido (local, iluminação)
- [ ] Estilo especificado (photorealistic, 8K)
- [ ] Negative prompt incluído (apenas SD 1.5/SDXL — FLUX não usa)
- [ ] Parâmetros técnicos definidos
- [ ] Consistente com Character Bible
- [ ] Versionado

### Anti-Patterns

❌ "beautiful woman" (muito vago)
✅ "26-year-old Brazilian woman with long brown hair and brown eyes" (específico)

❌ "good lighting" (vago)
✅ "natural daylight from large windows, soft shadows" (específico)

❌ "cool background" (vago)
✅ "modern gaming setup with RGB lighting and neon accents" (específico)

## Prompts para Roteiros (Script Writer)

### Estrutura

```
[Hook] + [Content] + [Call-to-Action]
```

### Exemplo: Promoção Shopee

```
Hook: "Você sabia que lojas como Shopee têm descontos exclusivos quase todos os dias?"

Content: "O problema é que essas ofertas acabam extremamente rápido e os sites são muito grandes. Eu sei que você não tem tempo para ficar olhando Shopee, Mercado Livre e Amazon o dia todo atrás de ofertas."

Call-to-Action: "Então eu tenho uma solução pra você. Nossa inteligência artificial varre 24h por dia atrás de ofertas para você pagar barato e economizar. Entre agora no nosso grupo e aproveita que está grátis por tempo limitado para os primeiros 100 participantes. Vem economizar com a gente!"
```

### Convenções

- Usar linguagem natural da personagem
- Incluir frases características
- Respeitar valores e restrições
- Tom adequado ao público

## Prompts para Voz (TTS)

### Estrutura

```
[Text] + [Emotion] + [Speed] + [Pitch]
```

### Exemplo

```
Text: "E aí, galera! Vem comigo nessa!"
Emotion: enthusiastic
Speed: normal to fast
Pitch: medium-high
```

## Armazenamento de Prompts

### Database

```sql
INSERT INTO prompt_library (project_id, category, name, prompt, negative_prompt, version, tags, is_approved)
VALUES (
    'project-uuid',
    'avatar',
    'Luna Gamer v1.0',
    'A 26-year-old Brazilian woman...',
    'ugly, blurry, low quality...',
    'v1.0',
    '["gamer", "rgb", "blue"]',
    true
);
```

### Arquivo YAML

```yaml
# prompts/avatar/luna_gamer_v1.0.yaml
name: Luna Gamer v1.0
category: avatar
version: v1.0
prompt: |
  A 26-year-old Brazilian woman with long brown wavy hair and brown eyes,
  smiling warmly at the camera,
  wearing casual gamer clothing (blue hoodie, black pants),
  in a modern gaming setup with RGB lighting,
  photorealistic, 8K, cinematic lighting
negative_prompt: |
  ugly, blurry, low quality, distorted face,
  bad anatomy, bad hands, bad eyes
tags:
  - gamer
  - rgb
  - blue
parameters:
  cfg: 7.5
  steps: 30
  sampler: euler_a
  width: 512
  height: 768
```

## Melhores Práticas

### Iteração

1. Começar com prompt simples
2. Adicionar detalhes gradualmente
3. Testar e ajustar
4. Documentar versão final

### Consistência

- Usar templates para variações
- Manter estilo consistente
- Versionar mudanças
- Documentar decisões

### Otimização

- FLUX: não usa negative prompt (campo vazio)
- SD 1.5/SDXL: usar negative prompts eficientes
- Ajustar CFG scale (FLUX: 1.0, SD: 7-12)
- Experimentar com samplers
- Monitorar qualidade vs tempo

## Exemplos Completos

### Avatar Completo

```yaml
positive: |
  A 26-year-old Brazilian woman with long brown wavy hair and brown eyes,
  smiling warmly at the camera,
  wearing casual gamer clothing (blue oversized hoodie with tech branding, black cargo pants),
  wearing gaming headphones around neck, black smartwatch on left wrist,
  in a modern gaming setup with RGB lighting (blue and purple neon),
  multiple monitors, mechanical keyboard, gaming mouse,
  photorealistic, 8K, cinematic lighting, soft shadows,
  highly detailed face, natural skin texture, sharp focus

negative: |
  ugly, blurry, low quality, distorted face,
  bad anatomy, bad hands, missing fingers, extra fingers,
  bad eyes, crossed eyes, asymmetrical face,
  old, wrinkles, overweight,
  watermark, signature, text, logo

parameters:
  cfg: 7.5
  steps: 30
  sampler: euler_a
  seed: 123456789
  width: 512
  height: 768
```

## Referência Rápida

| Categoria | Template |
|---|---|
| Avatar | `[Gender] [Age] [Nationality] [Appearance] [Expression] [Pose] [Outfit] [Background] [Lighting] [Style]` |
| Scene | `[Location] [Time of Day] [Lighting] [Atmosphere] [Details]` |
| Clothing | `[Type] [Color] [Style] [Accessories] [Fit]` |
| Lighting | `[Type] [Direction] [Intensity] [Color] [Effect]` |
| Expression | `[Emotion] [Intensity] [Micro-expressions] [Eye Contact]` |
| Roteiro | `[Hook] [Content] [Call-to-Action]` |
