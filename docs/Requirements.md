# Requirements — AI Influencer Factory

## Hardware Requirements

### Mínimo (v1.0 — Local)
| Componente | Especificação |
|---|---|
| **GPU** | NVIDIA RTX 3060 12GB (CUDA 12.6+) |
| **RAM** | 16GB |
| **Armazenamento** | 50GB SSD (modelos FLUX + dependências) |
| **CPU** | i5/Ryzen 5 ou superior |

### Recomendado
| Componente | Especificação |
|---|---|
| **GPU** | RTX 4070 12GB+ ou RTX 4090 24GB |
| **RAM** | 32GB |
| **Armazenamento** | 100GB NVMe SSD |
| **CPU** | i7/Ryzen 7 ou superior |

## Software Requirements

### Sistema Operacional
- Windows 10/11 (desenvolvimento atual)
- Linux Ubuntu 22.04+ (compatível, produção futura)

### Python
- Python 3.11+
- pip 23.0+

### Node.js
- Node.js 18+
- npm 9+

### CUDA
- CUDA 12.6+
- NVIDIA Driver atualizado

## Dependências v1.0

### Backend (`backend/requirements.txt`)
```
fastapi>=0.104.0
uvicorn>=0.24.0
python-dotenv>=1.0.0
sqlmodel>=0.0.14
pydantic>=2.5.0
httpx>=0.25.0
websocket-client>=1.6.0
python-multipart>=0.0.6
```

### Frontend (`frontend/package.json`)
```
react ^18.3.1
react-dom ^18.3.1
vite ^5.3.1
@vitejs/plugin-react ^4.3.1
tailwindcss ^3.4.4
postcss ^8.4.38
autoprefixer ^10.4.19
```

### ComfyUI
- ComfyUI (última versão via git)
- ComfyUI-Manager (opcional)

### Ollama
- Ollama para Windows
- Modelo: `huihui_ai/llama3.2-abliterate:3b` (~2.2GB)

## Modelos de IA (Storage)

| Modelo | Tamanho | Pasta ComfyUI |
|--------|---------|---------------|
| FLUX.1 Dev FP8 | ~17GB | `models/checkpoints/` |
| FLUX.1 Kontext Dev FP8 | ~12GB | `models/diffusion_models/` |
| ae.safetensors (VAE) | ~320MB | `models/vae/` |
| clip_l.safetensors | ~250MB | `models/text_encoders/` |
| t5xxl_fp8_e4m3fn_scaled.safetensors | ~5GB | `models/text_encoders/` |
| **Total** | **~35GB** | |

## Licenças

| Modelo/Software | Licença | Uso Comercial |
|---|---|---|
| FLUX.1 Dev | Non-Commercial | ❌ |
| FLUX.1 Kontext | Non-Commercial | ❌ |
| FLUX.1 Schnell | Apache 2.0 | ✅ |
| Ollama (llama3.2-abliterate) | Llama Community | ❌ |
| ComfyUI | GPL-3.0 | ✅ |
| FastAPI | MIT | ✅ |
| React | MIT | ✅ |
| TailwindCSS | MIT | ✅ |

## Performance Expected (v1.0)

| Operação | Tempo Estimado (RTX 3060 12GB) |
|-----------|-------------------------------|
| Geração FLUX.1 Dev (20 steps, 1024×1024) | ~60-90s |
| Geração FLUX.1 Kontext (20 steps) | ~60-90s |
| Interpretação LLM (Ollama 3B) | ~3-10s |
| Startup backend | ~2s |
| Startup frontend | ~1s |

## Network Requirements

### Local
- Conexão estável para download de modelos iniciais (~35GB)
- Sem necessidade de internet após setup

### Futuro (Cloud)
- Largura de banda mínima: 100 Mbps
- Latência para API: < 100ms
