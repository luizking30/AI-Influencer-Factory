# Database Design — AI Influencer Factory

> **Nota:** A v1.0 atual usa SQLite simples com SQLModel (tabelas `Character` e `Asset`). O schema multi-tenant abaixo é a **visão futura (v3.0 SaaS)**. Veja `backend/app/models/` para os models atuais.

## Visão Geral

Database multi-tenant desde o início, permitindo evolução de uso pessoal para SaaS. Começa com SQLite (migração para PostgreSQL na Fase 3).

## Estrutura

```
database/
├── schema.sql              # Schema inicial
├── migrations/             # Alembic migrations
├── seeds/                  # Dados iniciais
└── repositories/           # Data access layer
```

## Schema Multi-Tenant

### Relacionamento

```
organizations (1) ──< (N) users
organizations (1) ──< (N) projects
projects (1) ──< (N) characters
projects (1) ──< (N) assets
projects (1) ──< (N) workflows
projects (1) ──< (N) jobs
characters (1) ──< (N) assets
workflows (1) ──< (N) jobs
```

## Tabelas

### organizations

```sql
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    plan VARCHAR(50) DEFAULT 'free', -- free, pro, enterprise
    credits INTEGER DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### users

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'member', -- owner, admin, member
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### projects

```sql
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active', -- active, archived
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### characters

```sql
CREATE TABLE characters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    age INTEGER,
    gender VARCHAR(50),
    nationality VARCHAR(100),
    personality TEXT, -- JSON com traços de personalidade
    voice_profile_id UUID, -- Referência para asset de voz
    face_id UUID, -- Referência para asset de face
    version VARCHAR(20) DEFAULT 'v1.0',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### assets

```sql
CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    character_id UUID REFERENCES characters(id) ON DELETE SET NULL,
    type VARCHAR(50) NOT NULL, -- avatar, clothes, voice, background, logo
    name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    storage_provider VARCHAR(50) DEFAULT 'local', -- local, s3
    metadata JSONB, -- {seed, model, lora, prompt, negative_prompt, face_id, tags}
    version VARCHAR(20) DEFAULT 'v1.0',
    performance_score DECIMAL(3,2), -- 0.00 a 10.00
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### model_registry

```sql
CREATE TABLE model_registry (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, -- image, voice, animation, subtitle
    version VARCHAR(50) NOT NULL,
    license VARCHAR(100) NOT NULL, -- MIT, Apache, CPML, etc.
    hash VARCHAR(255),
    download_url VARCHAR(500),
    file_size_mb INTEGER,
    vram_min_gb INTEGER,
    vram_recommended_gb INTEGER,
    quality_score DECIMAL(3,2),
    compatibility JSONB, -- {cuda_version, python_version}
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### prompt_library

```sql
CREATE TABLE prompt_library (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL, -- avatar, clothes, scene, lighting
    name VARCHAR(255) NOT NULL,
    prompt TEXT NOT NULL,
    negative_prompt TEXT,
    version VARCHAR(20) DEFAULT 'v1.0',
    tags JSONB, -- ["gamer", "casual", "rgb"]
    is_approved BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### workflows

```sql
CREATE TABLE workflows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL, -- gaming-review, daily-news, amazon, shopee
    config JSONB NOT NULL, -- Configuração do workflow
    version VARCHAR(20) DEFAULT 'v1.0',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### jobs

```sql
CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    workflow_id UUID REFERENCES workflows(id) ON DELETE SET NULL,
    character_id UUID REFERENCES characters(id) ON DELETE SET NULL,
    type VARCHAR(50) NOT NULL, -- generate_avatar, generate_video, train_lora, publish
    status VARCHAR(50) DEFAULT 'pending', -- pending, running, completed, failed
    input_data JSONB, -- {script, prompt, settings}
    output_data JSONB, -- {video_path, thumbnail_path, duration}
    error_message TEXT,
    gpu_used VARCHAR(100),
    vram_used_gb DECIMAL(5,2),
    duration_seconds INTEGER,
    credits_consumed INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP
);
```

### benchmarks

```sql
CREATE TABLE benchmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
    model_id UUID REFERENCES model_registry(id) ON DELETE SET NULL,
    metric_name VARCHAR(100) NOT NULL, -- generation_time, vram_usage, quality_score
    metric_value DECIMAL(10,2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### content_planner

```sql
CREATE TABLE content_planner (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    day_of_week VARCHAR(20) NOT NULL, -- monday, tuesday, etc.
    content_type VARCHAR(100) NOT NULL, -- review, promotion, curiosity, hardware
    topic VARCHAR(255),
    target_platform VARCHAR(50), -- tiktok, instagram, youtube
    status VARCHAR(50) DEFAULT 'planned', -- planned, scheduled, published
    scheduled_date DATE,
    published_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### quality_control

```sql
CREATE TABLE quality_control (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
    check_type VARCHAR(100) NOT NULL, -- eyes, hands, sync, artifacts, audio, subtitle
    passed BOOLEAN NOT NULL,
    notes TEXT,
    reviewed_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Índices

```sql
-- Performance
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_project ON jobs(project_id);
CREATE INDEX idx_jobs_created_at ON jobs(created_at);
CREATE INDEX idx_assets_project ON assets(project_id);
CREATE INDEX idx_assets_character ON assets(character_id);
CREATE INDEX idx_workflows_project ON workflows(project_id);

-- Multi-tenant
CREATE INDEX idx_users_organization ON users(organization_id);
CREATE INDEX idx_projects_organization ON projects(organization_id);
CREATE INDEX idx_characters_project ON characters(project_id);
```

## Migrations (Alembic)

### Estrutura

```
database/migrations/
├── env.py
├── script.py.mako
└── versions/
    ├── 001_initial_schema.py
    ├── 002_add_billing.py
    └── 003_add_analytics.py
```

### Exemplo de Migration

```python
# versions/001_initial_schema.py
from alembic import op
import sqlalchemy as sa

def upgrade():
    op.create_table('organizations', ...)
    op.create_table('users', ...)
    # ... outras tabelas

def downgrade():
    op.drop_table('organizations')
    op.drop_table('users')
    # ... outras tabelas
```

> **Nota:** O inventário detalhado e versionado de modelos está em `docs/Model-Registry.md`.
> O seed abaixo é uma versão simplificada para o banco de dados.

### Model Registry Seed

```sql
INSERT INTO model_registry (name, type, version, license, vram_min_gb, quality_score) VALUES
('FLUX.1 Dev FP8', 'image', '1.0.0', 'Non-Commercial', 12, 9.5),
('FLUX.1 Kontext Dev FP8', 'image', '1.0.0', 'Non-Commercial', 12, 9.5),
('FLUX.1 Schnell FP8', 'image', '1.0.0', 'Apache 2.0', 12, 9.0),
('XTTS v2', 'voice', '2.0', 'CPML', 4, 8.5),
('Chatterbox', 'voice', '1.0.0', 'MIT', 8, 9.0),
('Kokoro-82M', 'voice', '0.1', 'Apache 2.0', 0, 8.5),
('LivePortrait', 'video', '1.0.0', 'Apache 2.0', 6, 9.0),
('LTX-Video', 'video', '1.0.0', 'Apache 2.0', 12, 8.5),
('LatentSync', 'lipsync', '1.0.0', 'Apache 2.0', 8, 9.0),
('MuseTalk', 'lipsync', '1.0.0', 'MIT', 6, 8.0),
('ESRGAN', 'upscale', '1.0.0', 'MIT', 2, 8.0),
('SUPIR', 'upscale', '1.0.0', 'Apache 2.0', 8, 9.5);
```

## Repositories (Data Access Layer)

### Estrutura

```
database/repositories/
├── base.py
├── organization_repository.py
├── user_repository.py
├── project_repository.py
├── character_repository.py
├── asset_repository.py
├── model_repository.py
├── prompt_repository.py
├── workflow_repository.py
└── job_repository.py
```

### Exemplo de Repository

```python
# database/repositories/base.py
from abc import ABC, abstractmethod
from typing import List, Optional
import uuid

class BaseRepository(ABC):
    def __init__(self, db):
        self.db = db

    @abstractmethod
    def create(self, entity):
        pass

    @abstractmethod
    def get_by_id(self, id: uuid.UUID):
        pass

    @abstractmethod
    def list(self, filters: dict = None) -> List:
        pass

    @abstractmethod
    def update(self, id: uuid.UUID, data: dict):
        pass

    @abstractmethod
    def delete(self, id: uuid.UUID):
        pass
```

## SQLite → PostgreSQL Migration

### Fase 1 (SQLite)
- Usar SQLite3 builtin
- Schema compatível com PostgreSQL
- Sem triggers ou procedures específicos

### Fase 3 (PostgreSQL)
- Migrar com `pg_dump` / `pg_restore`
- Habilitar JSONB (já suportado no SQLite como JSON)
- Adicionar triggers para updated_at
- Habilitar row-level security (RLS) para multi-tenant

### Migration Script

```python
# scripts/migrate_to_postgres.py
import sqlite3
import psycopg2
from datetime import datetime

def migrate_sqlite_to_postgres():
    # Conectar SQLite
    sqlite_conn = sqlite3.connect('database.db')
    sqlite_cursor = sqlite_conn.cursor()

    # Conectar PostgreSQL
    pg_conn = psycopg2.connect(...)
    pg_cursor = pg_conn.cursor()

    # Migrar cada tabela
    tables = ['organizations', 'users', 'projects', ...]
    for table in tables:
        # Exportar do SQLite
        sqlite_cursor.execute(f"SELECT * FROM {table}")
        rows = sqlite_cursor.fetchall()

        # Importar para PostgreSQL
        for row in rows:
            placeholders = ', '.join(['%s'] * len(row))
            pg_cursor.execute(
                f"INSERT INTO {table} VALUES ({placeholders})",
                row
            )

    pg_conn.commit()
```

## Considerações de Performance

### SQLite
- Bom para MVP local
- Suporta até 100GB
- Sem concorrência write-heavy

### PostgreSQL
- Suporta multi-tenant real
- Concorrência robusta
- JSONB para metadados
- Row-level security
- Connection pooling

## Backup Strategy

### SQLite
```bash
# Backup diário
cp database.db backups/database_$(date +%Y%m%d).db

# Backup semanal
tar -czf backups/weekly_$(date +%Y%m%d).tar.gz database.db
```

### PostgreSQL
```bash
# Backup diário
pg_dump -U user database > backups/daily_$(date +%Y%m%d).sql

# Backup semanal
pg_dump -U user -F c database > backups/weekly_$(date +%Y%m%d).dump
```

## Security

### Row-Level Security (PostgreSQL)

```sql
-- Habilitar RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Política: usuários só veem projetos da própria organização
CREATE POLICY org_isolation ON projects
    FOR ALL
    USING (organization_id IN (
        SELECT organization_id FROM users WHERE id = current_user_id()
    ));
```

### Encryption

- Senhas: bcrypt
- API keys: AES-256 (secrets em vault)
- Dados sensíveis: column-level encryption (opcional)
