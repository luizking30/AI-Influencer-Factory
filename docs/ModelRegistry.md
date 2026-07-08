# Model Registry — AI Influencer Factory Framework

## Visão Geral

Catálogo centralizado de modelos de IA com metadados completos, permitindo escolha informada baseada em VRAM, qualidade, licença e compatibilidade.

## Estrutura do Registry

```python
# database/repositories/model_repository.py
class ModelRepository:
    def __init__(self, db):
        self.db = db
    
    def register(self, model: ModelMetadata) -> ModelMetadata:
        """Registra um novo modelo"""
        return self.db.create(model)
    
    def get_by_type(self, type: str) -> List[ModelMetadata]:
        """Lista modelos por tipo (image, voice, animation, subtitle)"""
        return self.db.list({"type": type, "is_active": True})
    
    def get_compatible(self, vram_gb: int, type: str) -> List[ModelMetadata]:
        """Lista modelos compatíveis com VRAM disponível"""
        return self.db.list({
            "type": type,
            "vram_min_gb": {"$lte": vram_gb},
            "is_active": True
        })
    
    def update_benchmark(self, model_id: str, benchmark: Benchmark):
        """Atualiza benchmark de um modelo"""
        return self.db.update(model_id, {"benchmark": benchmark})
```

## Metadados de Modelo

```python
from dataclasses import dataclass
from typing import Dict, List

@dataclass
class ModelMetadata:
    name: str
    type: str  # image, voice, animation, subtitle
    version: str
    license: str  # MIT, Apache, CPML, etc.
    hash: str  # SHA256 do arquivo
    download_url: str
    file_size_mb: int
    vram_min_gb: int
    vram_recommended_gb: int
    quality_score: float  # 0.0 a 10.0
    compatibility: Dict  # {cuda_version, python_version}
    is_active: bool
    created_at: str
    updated_at: str
```

## Modelos Recomendados

### Image Engines

#### SD 1.5 Realistic Vision v6.0

| Propriedade | Valor |
|---|---|
| **Nome** | SD 1.5 Realistic Vision |
| **Versão** | v6.0 |
| **Licença** | CreativeML Open RAIL-M |
| **VRAM Mínimo** | 4GB |
| **VRAM Recomendado** | 6GB |
| **Qualidade** | 8.5/10 |
| **CUDA** | 11.8+ |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Rápido, estável, bom para pessoas |

#### SDXL Turbo

| Propriedade | Valor |
|---|---|
| **Nome** | SDXL Turbo |
| **Versão** | v1.0 |
| **Licença** | CreativeML Open RAIL-M |
| **VRAM Mínimo** | 8GB |
| **VRAM Recomendado** | 12GB |
| **Qualidade** | 9.0/10 |
| **CUDA** | 12.0+ |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Alta qualidade, mais lento que SD 1.5 |

#### FLUX.1 NF4

| Propriedade | Valor |
|---|---|
| **Nome** | FLUX.1 NF4 (quantizado) |
| **Versão** | v1.0 |
| **Licença** | Apache 2.0 |
| **VRAM Mínimo** | 6GB |
| **VRAM Recomendado** | 8GB |
| **Qualidade** | 9.5/10 |
| **CUDA** | 12.0+ |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Melhor qualidade, mais lento, requer quantização |

### Voice Engines

#### Chatterbox

| Propriedade | Valor |
|---|---|
| **Nome** | Chatterbox |
| **Versão** | v1.0 |
| **Licença** | MIT |
| **VRAM Mínimo** | 4GB |
| **VRAM Recomendado** | 6GB |
| **Qualidade** | 9.0/10 |
| **Clonagem** | ✅ 5s de referência |
| **Idiomas** | Inglês, PT-BR (parcial) |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Melhor qualidade, bateu ElevenLabs em testes |

#### Kokoro-82M

| Propriedade | Valor |
|---|---|
| **Nome** | Kokoro-82M |
| **Versão** | v1.0 |
| **Licença** | Apache 2.0 |
| **VRAM Mínimo** | 2GB |
| **VRAM Recomendado** | 3GB |
| **Qualidade** | 8.5/10 |
| **Clonagem** | ❌ Não clona |
| **Idiomas** | 8 idiomas (PT-BR?) |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Muito leve, rápido, vozes pré-feitas |

#### Piper

| Propriedade | Valor |
|---|---|
| **Nome** | Piper |
| **Versão** | v1.0 |
| **Licença** | MIT/GPL |
| **VRAM Mínimo** | <1GB |
| **VRAM Recomendado** | 1GB |
| **Qualidade** | 7.5/10 |
| **Clonagem** | ❌ Não clona |
| **Idiomas** | Muitos idiomas |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Ultra-leve, roda em CPU, qualidade menor |

#### XTTS v2

| Propriedade | Valor |
|---|---|
| **Nome** | XTTS v2 |
| **Versão** | v2.0 |
| **Licença** | CPML (não-comercial) |
| **VRAM Mínimo** | 4GB |
| **VRAM Recomendado** | 6GB |
| **Qualidade** | 8.5/10 |
| **Clonagem** | ✅ 6s de referência |
| **Idiomas** | 17 idiomas (incluindo PT-BR) |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ❌ Não |
| **Observações** | Excelente PT-BR, mas licença não-comercial |

### Animation Engines

#### LivePortrait

| Propriedade | Valor |
|---|---|
| **Nome** | LivePortrait |
| **Versão** | v1.0 |
| **Licença** | Apache 2.0 |
| **VRAM Mínimo** | 4GB |
| **VRAM Recomendado** | 8GB |
| **Qualidade** | 9.0/10 |
| **Resolução** | 256x256 / 512x512 |
| **Download** | GitHub |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Melhor qualidade, integração ComfyUI |

#### Hallo2

| Propriedade | Valor |
|---|---|
| **Nome** | Hallo2 |
| **Versão** | v1.0 |
| **Licença** | Apache 2.0 |
| **VRAM Mínimo** | 8GB |
| **VRAM Recomendado** | 12GB |
| **Qualidade** | 9.2/10 |
| **Resolução** | 512x512 |
| **Download** | GitHub |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Mais realista, mais pesado |

### Subtitle Engines

#### Whisper v3

| Propriedade | Valor |
|---|---|
| **Nome** | Whisper |
| **Versão** | v3.0 |
| **Licença** | MIT |
| **VRAM Mínimo** | 1GB |
| **VRAM Recomendado** | 2GB |
| **Qualidade** | 9.5/10 |
| **Idiomas** | 99 idiomas (incluindo PT-BR) |
| **Download** | GitHub |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Padrão da indústria, muito preciso |

## Consistência Facial

### IP-Adapter FaceID (SD 1.5)

| Propriedade | Valor |
|---|---|
| **Nome** | IP-Adapter FaceID |
| **Versão** | v1.0 |
| **Licença** | Apache 2.0 |
| **VRAM Mínimo** | 4GB |
| **VRAM Recomendado** | 6GB |
| **Qualidade** | 8.5/10 |
| **Compatibilidade** | SD 1.5 |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Consistência facial para SD 1.5 |

### PuLID (FLUX)

| Propriedade | Valor |
|---|---|
| **Nome** | PuLID |
| **Versão** | v1.0 |
| **Licença** | Apache 2.0 |
| **VRAM Mínimo** | 8GB |
| **VRAM Recomendado** | 12GB |
| **Qualidade** | 9.0/10 |
| **Compatibilidade** | FLUX |
| **Download** | HuggingFace |
| **Hash** | SHA256:... |
| **Uso Comercial** | ✅ Sim |
| **Observações** | Consistência facial para FLUX, superior |

## Compatibilidade por Hardware

### RTX 3050 8GB (Fase 1)

| Engine | Modelo | Status |
|---|---|---|
| Image | SD 1.5 Realistic Vision | ✅ Recomendado |
| Image | SDXL Turbo | ⚠️ Apertado |
| Image | FLUX.1 NF4 | ⚠️ Lento |
| Voice | Chatterbox | ✅ Recomendado |
| Voice | Kokoro-82M | ✅ Excelente |
| Voice | Piper | ✅ Excelente |
| Voice | XTTS v2 | ✅ OK (não-comercial) |
| Animation | LivePortrait 256px | ✅ Recomendado |
| Animation | LivePortrait 512px | ⚠️ Apertado |
| Subtitle | Whisper | ✅ Excelente |

### RTX 3060 12GB (Fase 2)

| Engine | Modelo | Status |
|---|---|---|
| Image | SD 1.5 Realistic Vision | ✅ Excelente |
| Image | SDXL Turbo | ✅ Recomendado |
| Image | FLUX.1 NF4 | ✅ Recomendado |
| Voice | Chatterbox | ✅ Excelente |
| Voice | Kokoro-82M | ✅ Excelente |
| Voice | Piper | ✅ Excelente |
| Voice | XTTS v2 | ✅ Excelente (não-comercial) |
| Animation | LivePortrait 256px | ✅ Excelente |
| Animation | LivePortrait 512px | ✅ Recomendado |
| Animation | Hallo2 | ⚠️ Apertado |
| Subtitle | Whisper | ✅ Excelente |

### RTX 4090 24GB (Fase 3 - Cloud)

| Engine | Modelo | Status |
|---|---|
| Image | SD 1.5 Realistic Vision | ✅ Excelente |
| Image | SDXL Turbo | ✅ Excelente |
| Image | FLUX.1 (não quantizado) | ✅ Excelente |
| Voice | Chatterbox | ✅ Excelente |
| Voice | Kokoro-82M | ✅ Excelente |
| Voice | Piper | ✅ Excelente |
| Voice | XTTS v2 | ✅ Excelente (não-comercial) |
| Animation | LivePortrait 512px | ✅ Excelente |
| Animation | Hallo2 | ✅ Recomendado |
| Animation | MuseTalk | ✅ Recomendado |
| Subtitle | Whisper | ✅ Excelente |

## Licenças e Uso Comercial

| Modelo | Licença | Uso Comercial | Observações |
|---|---|---|---|
| SD 1.5 | CreativeML Open RAIL-M | ✅ | Restrições de conteúdo |
| SDXL | CreativeML Open RAIL-M | ✅ | Restrições de conteúdo |
| FLUX | Apache 2.0 | ✅ | Sem restrições |
| Chatterbox | MIT | ✅ | Sem restrições |
| Kokoro | Apache 2.0 | ✅ | Sem restrições |
| Piper | MIT/GPL | ✅ | GPL tem copyleft |
| XTTS v2 | CPML | ❌ | Não-comercial |
| LivePortrait | Apache 2.0 | ✅ | Sem restrições |
| Hallo2 | Apache 2.0 | ✅ | Sem restrições |
| Whisper | MIT | ✅ | Sem restrições |
| IP-Adapter | Apache 2.0 | ✅ | Sem restrições |
| PuLID | Apache 2.0 | ✅ | Sem restrições |

## Download e Storage

### Localização

Todos os modelos ficam em `D:\AI\Models\` (fora do repositório).

### Estrutura

```
D:\AI\Models\
├── image/
│   ├── sd15/
│   │   ├── realistic_vision_v6.safetensors
│   │   └── ip_adapter_faceid/
│   ├── sdxl/
│   │   └── sdxl_turbo.safetensors
│   └── flux/
│       └── flux_nf4.safetensors
├── voice/
│   ├── chatterbox/
│   ├── kokoro/
│   ├── piper/
│   └── xtts/
├── animation/
│   ├── liveportrait/
│   └── hallo2/
└── subtitle/
    └── whisper/
```

### Script de Download

```python
# scripts/download_models.py
import requests
from pathlib import Path
import hashlib

def download_model(url: str, destination: Path, expected_hash: str = None):
    """Baixa modelo e verifica hash"""
    response = requests.get(url, stream=True)
    destination.parent.mkdir(parents=True, exist_ok=True)
    
    with open(destination, 'wb') as f:
        for chunk in response.iter_content(chunk_size=8192):
            f.write(chunk)
    
    if expected_hash:
        actual_hash = hashlib.sha256(destination.read_bytes()).hexdigest()
        if actual_hash != expected_hash:
            raise ValueError(f"Hash mismatch: {actual_hash} != {expected_hash}")
    
    print(f"Downloaded: {destination}")

# Exemplo
download_model(
    url="https://huggingface.co/.../realistic_vision_v6.safetensors",
    destination=Path("D:/AI/Models/image/sd15/realistic_vision_v6.safetensors"),
    expected_hash="..."
)
```

## Benchmark

### Métricas

| Métrica | Descrição |
|---|---|
| **generation_time** | Tempo para gerar uma imagem/vídeo |
| **vram_usage** | VRAM usado durante geração |
| **quality_score** | Avaliação subjetiva da qualidade |
| **consistency_score** | Consistência de identidade |

### Exemplo de Benchmark

```python
@dataclass
class Benchmark:
    model_id: str
    gpu: str  # RTX 3050, RTX 3060, etc.
    generation_time: float  # segundos
    vram_usage_gb: float
    quality_score: float
    consistency_score: float
    notes: str
    timestamp: str
```

## Atualização de Modelos

### Processo

1. Novo modelo disponível
2. Testar em environment isolado
3. Rodar benchmarks
4. Comparar com modelo atual
5. Se superior: atualizar registry
6. Marcar modelo antigo como deprecated

### Versionamento

Modelos são versionados (v1.0, v1.1, v2.0). Versões antigas permanecem disponíveis para rollback.

## Recomendações por Fase

### Fase 1 (RTX 3050 8GB)
- Image: SD 1.5 Realistic Vision
- Voice: Chatterbox ou Kokoro
- Animation: LivePortrait 256px
- Subtitle: Whisper

### Fase 2 (RTX 3060 12GB)
- Image: SDXL Turbo ou FLUX NF4
- Voice: Chatterbox
- Animation: LivePortrait 512px
- Subtitle: Whisper

### Fase 3 (Cloud RTX 4090 24GB)
- Image: FLUX (não quantizado)
- Voice: Chatterbox
- Animation: Hallo2 ou MuseTalk
- Subtitle: Whisper
