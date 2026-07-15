# API Architecture — AI Influencer Factory

> **Nota:** A v1.0 atual usa FastAPI com routers simples em `backend/app/api/` (characters, chat, assets). A arquitetura completa abaixo (controllers, services, schemas, auth) é a **visão futura (v3.0 SaaS)**. Veja `Architecture.md` para detalhes da implementação atual.

## Visão Geral

API RESTful construída com FastAPI, seguindo arquitetura limpa com separação clara entre controllers, services, schemas e authentication.

## Estrutura

```
application/
├── api/
│   ├── __init__.py
│   ├── main.py              # FastAPI app
│   ├── dependencies.py     # Dependency injection
│   └── routers/
│       ├── auth.py
│       ├── organizations.py
│       ├── projects.py
│       ├── characters.py
│       ├── assets.py
│       ├── workflows.py
│       ├── jobs.py
│       └── analytics.py
├── services/
│   ├── __init__.py
│   ├── auth_service.py
│   ├── project_service.py
│   ├── character_service.py
│   ├── asset_service.py
│   ├── workflow_service.py
│   └── job_service.py
├── controllers/
│   ├── __init__.py
│   ├── auth_controller.py
│   ├── project_controller.py
│   └── ...
├── schemas/
│   ├── __init__.py
│   ├── user.py
│   ├── project.py
│   ├── character.py
│   ├── asset.py
│   ├── workflow.py
│   └── job.py
└── authentication/
    ├── __init__.py
    ├── jwt_handler.py
    ├── password_handler.py
    └── permissions.py
```

## Camadas

### 1. API Layer (Routers)
- Endpoints HTTP
- Validação de entrada
- Dependency injection
- Error handling

### 2. Controller Layer
- Orquestração de requests
- Validação de negócio
- Chamada de services

### 3. Service Layer
- Lógica de negócio
- Integração com repositories
- Orquestração de engines

### 4. Schema Layer
- Modelos Pydantic
- Validação de dados
- Serialização/deserialização

### 5. Authentication Layer
- JWT tokens
- Password hashing
- RBAC (Role-Based Access Control)

## Endpoints

### Authentication

#### POST /api/v1/auth/register
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe",
  "organization_name": "My Company"
}
```

#### POST /api/v1/auth/login
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

Response:
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

#### POST /api/v1/auth/refresh
```json
{
  "refresh_token": "eyJ..."
}
```

### Organizations

#### GET /api/v1/organizations
- Listar organizações do usuário

#### GET /api/v1/organizations/{id}
- Detalhes da organização

#### PUT /api/v1/organizations/{id}
- Atualizar organização

### Projects

#### GET /api/v1/projects
- Listar projetos

#### POST /api/v1/projects
```json
{
  "name": "My Influencer",
  "description": "Marketing avatar"
}
```

#### GET /api/v1/projects/{id}
- Detalhes do projeto

#### PUT /api/v1/projects/{id}
- Atualizar projeto

#### DELETE /api/v1/projects/{id}
- Arquivar projeto

### Characters

#### GET /api/v1/projects/{project_id}/characters
- Listar personagens

#### POST /api/v1/projects/{project_id}/characters
```json
{
  "name": "Luna",
  "age": 26,
  "gender": "female",
  "nationality": "Brazilian",
  "personality": {
    "traits": ["energetic", "friendly", "tech-savvy"],
    "forbidden_language": ["offensive words"],
    "catchphrases": ["E aí, galera!"]
  }
}
```

#### GET /api/v1/characters/{id}
- Detalhes da personagem

#### PUT /api/v1/characters/{id}
- Atualizar personagem

### Assets

#### GET /api/v1/projects/{project_id}/assets
- Listar ativos

#### POST /api/v1/projects/{project_id}/assets
```json
{
  "type": "avatar",
  "name": "Luna v1",
  "file": "multipart/form-data",
  "metadata": {
    "seed": 123456,
    "model": "SD 1.5 Realistic Vision",
    "lora": "luna_style_v3",
    "prompt": "...",
    "negative_prompt": "...",
    "face_id": "face_001",
    "tags": ["gamer", "rgb"]
  }
}
```

#### GET /api/v1/assets/{id}
- Detalhes do ativo

#### DELETE /api/v1/assets/{id}
- Deletar ativo

### Workflows

#### GET /api/v1/projects/{project_id}/workflows
- Listar workflows

#### POST /api/v1/projects/{project_id}/workflows
```json
{
  "name": "Gaming Review Pipeline",
  "type": "gaming-review",
  "config": {
    "image_engine": "flux",
    "image_model": "dev",
    "speech_engine": "xtts",
    "video_engine": "liveportrait",
    "lipsync_engine": "latent_sync",
    "upscale_engine": "esrgan",
    "resolution": "1080x1920"
  }
}
```

#### GET /api/v1/workflows/{id}
- Detalhes do workflow

#### PUT /api/v1/workflows/{id}
- Atualizar workflow

### Jobs

#### GET /api/v1/projects/{project_id}/jobs
- Listar jobs

#### POST /api/v1/projects/{project_id}/jobs
```json
{
  "workflow_id": "uuid",
  "character_id": "uuid",
  "type": "generate_video",
  "input_data": {
    "script": "Olá! Hoje vou falar sobre...",
    "prompt": "gamer setup rgb",
    "settings": {
      "duration": 30,
      "resolution": "1080x1920"
    }
  }
}
```

#### GET /api/v1/jobs/{id}
- Status do job

#### GET /api/v1/jobs/{id}/output
- Download do output

### Analytics

#### GET /api/v1/projects/{project_id}/analytics
- Métricas do projeto

```json
{
  "total_videos": 150,
  "total_views": 50000,
  "avg_engagement": 8.5,
  "top_performing": [...]
}
```

## Exemplo de Implementação

### Router (application/api/routers/projects.py)

```python
from fastapi import APIRouter, Depends, HTTPException
from application.schemas.project import ProjectCreate, ProjectResponse
from application.services.project_service import ProjectService
from application.api.dependencies import get_current_user

router = APIRouter(prefix="/api/v1/projects", tags=["projects"])

@router.get("/", response_model=list[ProjectResponse])
async def list_projects(
    current_user = Depends(get_current_user),
    service: ProjectService = Depends()
):
    return service.list_by_organization(current_user.organization_id)

@router.post("/", response_model=ProjectResponse)
async def create_project(
    project: ProjectCreate,
    current_user = Depends(get_current_user),
    service: ProjectService = Depends()
):
    return service.create(project, current_user.organization_id)
```

### Service (application/services/project_service.py)

```python
from typing import List
from application.schemas.project import ProjectCreate, ProjectResponse
from database.repositories.project_repository import ProjectRepository

class ProjectService:
    def __init__(self, repo: ProjectRepository):
        self.repo = repo

    def create(self, data: ProjectCreate, organization_id: str) -> ProjectResponse:
        project = self.repo.create({
            **data.dict(),
            "organization_id": organization_id
        })
        return ProjectResponse.from_orm(project)

    def list_by_organization(self, organization_id: str) -> List[ProjectResponse]:
        projects = self.repo.list({"organization_id": organization_id})
        return [ProjectResponse.from_orm(p) for p in projects]
```

### Schema (application/schemas/project.py)

```python
from pydantic import BaseModel, Field
from datetime import datetime
from uuid import UUID

class ProjectBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    description: str = None

class ProjectCreate(ProjectBase):
    pass

class ProjectResponse(ProjectBase):
    id: UUID
    organization_id: UUID
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
```

### Authentication (application/authentication/jwt_handler.py)

```python
from datetime import datetime, timedelta
from typing import Optional
import jwt
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt
```

### Dependencies (application/api/dependencies.py)

```python
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from application.authentication.jwt_handler import decode_token

security = HTTPBearer()

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials
    payload = decode_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    return payload
```

## Main App (application/api/main.py)

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from application.api.routers import auth, projects, characters, assets, workflows, jobs

app = FastAPI(
    title="AI Influencer Factory API",
    description="API for AI influencer generation and management",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(characters.router)
app.include_router(assets.router)
app.include_router(workflows.router)
app.include_router(jobs.router)

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
```

## OpenAPI/Swagger

FastAPI gera automaticamente documentação em:
- `/docs` — Swagger UI
- `/redoc` — ReDoc

## Rate Limiting

```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@app.post("/api/v1/jobs")
@limiter.limit("10/minute")
async def create_job(...):
    ...
```

## Error Handling

```python
from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "path": str(request.url)}
    )
```

## Response Format

### Success
```json
{
  "data": {...},
  "meta": {
    "timestamp": "2026-07-08T03:00:00Z",
    "request_id": "uuid"
  }
}
```

### Error
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [...]
  },
  "meta": {
    "timestamp": "2026-07-08T03:00:00Z",
    "request_id": "uuid"
  }
}
```

## Versioning

URL versioning: `/api/v1/`, `/api/v2/`

## Pagination

```
GET /api/v1/projects?page=1&limit=20
```

Response:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

## Webhooks (Fase 3)

Job completion webhook:
```json
{
  "event": "job.completed",
  "job_id": "uuid",
  "status": "completed",
  "output": {...}
}
```
