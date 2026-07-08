# Workflow Guide — AI Influencer Factory Framework

## Visão Geral

Guia de workflows do ComfyUI para geração de avatares, consistência facial e animação. Workflows são versionados e documentados para reprodutibilidade.

## Estrutura de Workflows

```
workflows/
├── v1/
│   ├── avatar_generation_sd15.json
│   ├── face_consistency_ipadapter.json
│   └── animation_liveportrait.json
├── v2/
│   └── (futuras versões)
└── experimental/
    └── (testes)
```

## Workflow 1: Avatar Generation (SD 1.5)

### Objetivo
Gerar avatar base com consistência facial usando SD 1.5 + IP-Adapter FaceID.

### Nodes

```
1. Load Checkpoint (SD 1.5 Realistic Vision)
2. Load IP-Adapter FaceID
3. CLIP Text Encode (Positive Prompt)
4. CLIP Text Encode (Negative Prompt)
5. KSampler (Generation)
6. VAE Decode
7. Save Image
```

### Configuração

```json
{
  "checkpoint": "D:/AI/Models/image/sd15/realistic_vision_v6.safetensors",
  "ip_adapter": "D:/AI/Models/image/sd15/ip_adapter_faceid/",
  "positive_prompt": "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, smiling warmly at the camera, wearing casual gamer clothing (blue hoodie, black pants), in a modern gaming setup with RGB lighting, photorealistic, 8K, cinematic lighting",
  "negative_prompt": "ugly, blurry, low quality, distorted face, bad anatomy, bad hands, bad eyes, crossed eyes, asymmetrical face",
  "cfg_scale": 7.5,
  "steps": 30,
  "sampler": "euler_a",
  "seed": 123456789,
  "width": 512,
  "height": 768,
  "face_id_image": "path/to/reference_face.jpg"
}
```

### Passo a Passo

1. **Load Checkpoint**
   - Carregar SD 1.5 Realistic Vision v6.0
   - Caminho: `D:/AI/Models/image/sd15/realistic_vision_v6.safetensors`

2. **Load IP-Adapter FaceID**
   - Carregar modelo IP-Adapter FaceID
   - Caminho: `D:/AI/Models/image/sd15/ip_adapter_faceid/`
   - Imagem de referência: foto da face desejada

3. **CLIP Text Encode (Positive)**
   - Prompt positivo do PromptGuide
   - Exemplo: prompt de avatar Luna

4. **CLIP Text Encode (Negative)**
   - Prompt negativo universal
   - Exemplo: "ugly, blurry, low quality..."

5. **KSampler**
   - CFG scale: 7.5
   - Steps: 30
   - Sampler: euler_a
   - Seed: fixo para reprodutibilidade

6. **VAE Decode**
   - Decodificar latentes para imagem

7. **Save Image**
   - Salvar em `outputs/avatars/`
   - Nome: `luna_avatar_v1.0_seed123456789.png`

### Output

Imagem PNG 512x768 (portrait) com avatar consistente.

---

## Workflow 2: Face Consistency (IP-Adapter)

### Objetivo
Manter consistência facial em múltiplas imagens usando IP-Adapter FaceID.

### Nodes

```
1. Load Checkpoint (SD 1.5)
2. Load IP-Adapter FaceID
3. Load Face Reference
4. CLIP Text Encode (Scene Prompt)
5. CLIP Text Encode (Negative Prompt)
6. IP-Adapter Apply
7. KSampler
8. VAE Decode
9. Save Image
```

### Configuração

```json
{
  "checkpoint": "D:/AI/Models/image/sd15/realistic_vision_v6.safetensors",
  "ip_adapter": "D:/AI/Models/image/sd15/ip_adapter_faceid/",
  "face_reference": "outputs/avatars/luna_base_v1.0.png",
  "scene_prompt": "in a modern gaming setup with RGB lighting, photorealistic, 8K",
  "negative_prompt": "ugly, blurry, low quality, distorted face, bad anatomy",
  "cfg_scale": 7.5,
  "steps": 30,
  "sampler": "euler_a",
  "ip_adapter_weight": 0.8
}
```

### Passo a Passo

1. **Load Checkpoint**
   - Mesmo checkpoint do Workflow 1

2. **Load IP-Adapter FaceID**
   - Mesmo modelo do Workflow 1

3. **Load Face Reference**
   - Imagem base gerada no Workflow 1
   - Serve como referência de face

4. **CLIP Text Encode (Scene)**
   - Prompt apenas de cenário (sem descrição de face)
   - Exemplo: "in a modern gaming setup with RGB lighting"

5. **CLIP Text Encode (Negative)**
   - Prompt negativo universal

6. **IP-Adapter Apply**
   - Aplicar consistência facial
   - Weight: 0.8 (ajustável)

7. **KSampler**
   - Mesmos parâmetros do Workflow 1

8. **VAE Decode**
   - Decodificar latentes

9. **Save Image**
   - Salvar em `outputs/avatars/`
   - Nome: `luna_gamer_v1.0_seed123456789.png`

### Output

Imagem PNG com mesma face em cenário diferente.

---

## Workflow 3: Animation (LivePortrait)

### Objetivo
Animar avatar estático para falar com sincronia labial usando LivePortrait.

### Nodes

```
1. Load LivePortrait Model
2. Load Source Image (Avatar)
3. Load Driving Video (Áudio + Vídeo de referência)
4. Face Detection
5. Animation Generate
6. Save Video
```

### Configuração

```json
{
  "liveportrait_model": "D:/AI/Models/animation/liveportrait/",
  "source_image": "outputs/avatars/luna_base_v1.0.png",
  "driving_video": "inputs/reference_video.mp4",
  "audio_file": "outputs/audio/luna_voice_v1.0.wav",
  "resolution": "256x256",
  "fps": 30,
  "duration": 30
}
```

### Passo a Passo

1. **Load LivePortrait Model**
   - Carregar modelo LivePortrait
   - Caminho: `D:/AI/Models/animation/liveportrait/`

2. **Load Source Image**
   - Imagem avatar gerada no Workflow 1
   - Deve ter face clara e visível

3. **Load Driving Video**
   - Vídeo de referência para expressões
   - Ou usar áudio direto

4. **Face Detection**
   - Detectar face na imagem de origem

5. **Animation Generate**
   - Gerar animação com sincronia labial
   - Resolução: 256x256 (Fase 1) ou 512x512 (Fase 2)

6. **Save Video**
   - Salvar em `outputs/videos/`
   - Nome: `luna_video_v1.0.mp4`

### Output

Vídeo MP4 com avatar falando.

---

## Workflow 4: Voice Generation (Chatterbox)

### Objetivo
Gerar voz PT-BR clonada ou sintética usando Chatterbox.

### Nodes

```
1. Load Chatterbox Model
2. Load Reference Audio (se clonagem)
3. Text Input
4. TTS Generate
5. Save Audio
```

### Configuração

```json
{
  "chatterbox_model": "D:/AI/Models/voice/chatterbox/",
  "reference_audio": "inputs/reference_voice.wav",
  "text": "Você sabia que lojas como Shopee têm descontos exclusivos quase todos os dias?",
  "language": "pt-BR",
  "sample_rate": 22050
}
```

### Passo a Passo

1. **Load Chatterbox Model**
   - Carregar modelo Chatterbox
   - Caminho: `D:/AI/Models/voice/chatterbox/`

2. **Load Reference Audio** (opcional)
   - 5 segundos de voz para clonagem
   - Se não fornecido, usa voz sintética

3. **Text Input**
   - Roteiro do Script Writer Agent
   - Exemplo: "Você sabia que..."

4. **TTS Generate**
   - Gerar áudio
   - Idioma: pt-BR

5. **Save Audio**
   - Salvar em `outputs/audio/`
   - Nome: `luna_voice_v1.0.wav`

### Output

Áudio WAV com voz PT-BR.

---

## Workflow 5: Subtitle Generation (Whisper)

### Objetivo
Gerar legendas automáticas PT-BR usando Whisper.

### Nodes

```
1. Load Whisper Model
2. Load Audio File
3. Transcribe
4. Format Subtitles
5. Save SRT
```

### Configuração

```json
{
  "whisper_model": "D:/AI/Models/subtitle/whisper/",
  "audio_file": "outputs/audio/luna_voice_v1.0.wav",
  "language": "pt",
  "model_size": "base"
}
```

### Passo a Passo

1. **Load Whisper Model**
   - Carregar modelo Whisper
   - Caminho: `D:/AI/Models/subtitle/whisper/`
   - Tamanho: base (rápido) ou large (preciso)

2. **Load Audio File**
   - Áudio gerado no Workflow 4

3. **Transcribe**
   - Transcrever áudio para texto
   - Idioma: pt (Português)

4. **Format Subtitles**
   - Formatar como SRT
   - Timestamps automáticos

5. **Save SRT**
   - Salvar em `outputs/subtitles/`
   - Nome: `luna_subtitle_v1.0.srt`

### Output

Arquivo SRT com legendas sincronizadas.

---

## Workflow 6: Video Composition (FFmpeg)

### Objetivo
Compor vídeo final com legendas, música e logo usando FFmpeg.

### Nodes

```
1. Load Video (Animation)
2. Load Audio (Voice)
3. Load Subtitles (SRT)
4. Load Background Music
5. Load Logo
6. Compose
7. Format (9:16)
8. Save Final Video
```

### Configuração

```json
{
  "video_input": "outputs/videos/luna_video_v1.0.mp4",
  "audio_input": "outputs/audio/luna_voice_v1.0.wav",
  "subtitles_input": "outputs/subtitles/luna_subtitle_v1.0.srt",
  "background_music": "assets/music/upbeat.mp3",
  "logo": "assets/logos/logo.png",
  "output_resolution": "1080x1920",
  "output_format": "mp4",
  "fps": 30
}
```

### Passo a Passo

1. **Load Video**
   - Vídeo animado do Workflow 3

2. **Load Audio**
   - Voz do Workflow 4

3. **Load Subtitles**
   - Legendas do Workflow 5

4. **Load Background Music**
   - Música de fundo (opcional)
   - Volume baixo

5. **Load Logo**
   - Logo da marca (opcional)
   - Posição: canto superior direito

6. **Compose**
   - Juntar vídeo + áudio
   - Adicionar legendas
   - Adicionar música
   - Adicionar logo

7. **Format**
   - Redimensionar para 9:16 (1080x1920)
   - Formato TikTok/Instagram

8. **Save Final Video**
   - Salvar em `outputs/videos/final/`
   - Nome: `luna_final_v1.0.mp4`

### Output

Vídeo MP4 1080x1920 pronto para publicação.

---

## Pipeline Completo

### Fluxo

```
Script Writer Agent
  ↓
Roteiro
  ↓
Voice Engine (Workflow 4)
  ↓
Áudio
  ↓
Subtitle Engine (Workflow 5)
  ↓
Legendas
  ↓
Image Engine (Workflow 1)
  ↓
Avatar
  ↓
Animation Engine (Workflow 3)
  ↓
Vídeo Animado
  ↓
Video Composer (Workflow 6)
  ↓
Vídeo Final
```

### Orquestração

```python
# scripts/pipeline/pipeline_manager.py
class PipelineManager:
    def __init__(self):
        self.image_engine = ImageEngine()
        self.voice_engine = VoiceEngine()
        self.animation_engine = AnimationEngine()
        self.subtitle_engine = SubtitleEngine()
        self.video_composer = VideoComposer()
    
    def generate_video(self, script: str, character: CharacterBible) -> str:
        # Gerar voz
        audio = self.voice_engine.generate(script, character.voice_profile)
        
        # Gerar legendas
        subtitles = self.subtitle_engine.generate(audio)
        
        # Gerar avatar
        avatar = self.image_engine.generate_avatar(character)
        
        # Animar
        video = self.animation_engine.animate(avatar, audio)
        
        # Compor
        final_video = self.video_composer.compose(
            video=video,
            audio=audio,
            subtitles=subtitles
        )
        
        return final_video
```

---

## Versionamento de Workflows

### Estrutura

```
workflows/
├── v1/
│   ├── avatar_generation_sd15.json
│   ├── face_consistency_ipadapter.json
│   ├── animation_liveportrait.json
│   ├── voice_chatterbox.json
│   ├── subtitle_whisper.json
│   └── composition_ffmpeg.json
├── v2/
│   └── (futuras versões com SDXL/FLUX)
└── experimental/
    └── (testes)
```

### Processo de Atualização

1. Criar nova versão em `v2/`
2. Documentar mudanças
3. Testar em `experimental/`
4. Se aprovado: mover para `v2/`
5. Manter `v1/` para rollback

---

## Melhores Práticas

### Reprodutibilidade

- Sempre fixar seed
- Documentar todos os parâmetros
- Versionar workflows
- Salvar prompts usados

### Performance

- Usar resolução menor durante testes
- Ajustar steps conforme qualidade desejada
- Monitorar VRAM
- Usar modelos quantizados quando possível

### Qualidade

- Iterar prompts
- Ajustar CFG scale
- Testar diferentes samplers
- Validar com Quality Control

---

## Troubleshooting

### Problema: Face inconsistente

**Solução:**
- Aumentar IP-Adapter weight
- Usar imagem de referência mais clara
- Verificar se face está detectada corretamente

### Problema: Sincronia labial ruim

**Solução:**
- Usar áudio mais claro
- Aumentar resolução do LivePortrait
- Testar diferentes modelos de animação

### Problema: Vídeo lento

**Solução:**
- Reduzir steps
- Usar modelo mais leve
- Reduzir resolução
- Usar GPU mais potente

---

## Referência Rápida

| Workflow | Engine | Input | Output |
|---|---|---|---|
| Avatar Generation | SD 1.5 | Prompt + Face Reference | Imagem PNG |
| Face Consistency | IP-Adapter | Scene Prompt + Face Reference | Imagem PNG |
| Animation | LivePortrait | Avatar + Áudio | Vídeo MP4 |
| Voice | Chatterbox | Texto | Áudio WAV |
| Subtitle | Whisper | Áudio | Arquivo SRT |
| Composition | FFmpeg | Vídeo + Áudio + Legendas | Vídeo MP4 |
