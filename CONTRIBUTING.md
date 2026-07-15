# Contributing — AI Influencer Factory

## Setup do Ambiente

Veja [Installation.md](docs/Installation.md) para o guia completo de instalação.

## Estrutura do Projeto

```
AI-Influencer-Factory/
├── backend/          # FastAPI + SQLModel + SQLite
├── frontend/         # React + Vite + Tailwind
├── data/             # SQLite DB + assets gerados
└── docs/             # Documentação de engenharia
```

## Convenções

### Python (Backend)
- **Formatter**: Black
- **Linter**: Flake8
- **Type checker**: mypy (opcional)
- **Import order**: stdlib → third-party → local

### JavaScript (Frontend)
- **Formatter**: Prettier
- **Linter**: ESLint
- **Style**: Functional components com hooks

### Documentação
- Todos os `.md` em português (com termos técnicos em inglês quando necessário)
- Diagramas em ASCII art ou Mermaid
- Código inline com backticks

### Commits
- Use mensagens descritivas no formato: `tipo: descrição`
- Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`
- Exemplo: `feat: add FLUX.1 Kontext workflow for image editing`

## Fluxo de Trabalho

1. Criar branch: `git checkout -b feat/nova-feature`
2. Fazer alterações mantendo o código limpo
3. Testar: `python -m pytest` (backend) e `npm run build` (frontend)
4. Commit com mensagem descritiva
5. Push e criar Pull Request

## Testes

### Backend
```powershell
cd backend
python -m pytest
```

### Frontend
```powershell
cd frontend
npm run build
```

### Teste Manual (Geração de Imagem)
```powershell
cd backend
python quick_generate.py
```

## Notas

- Modelos de IA não são commitados no repositório (ficam no ComfyUI)
- Arquivo `.env` nunca deve ser commitado
- Imagens geradas (`data/assets/`) são ignoradas pelo git
