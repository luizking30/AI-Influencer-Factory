# Security — AI Influencer Factory

> **Nota:** A v1.0 atual é local e single-user, sem autenticação. Este documento descreve a **visão futura (v3.0 SaaS)** com security em camadas.

## Visão Geral

Abordagem de segurança em camadas, desde autenticação até proteção de dados, seguindo princípios de defense-in-depth.

## Camadas de Segurança

### 1. Authentication
### 2. Authorization
### 3. Data Protection
### 4. Network Security
### 5. Infrastructure Security
### 6. Compliance

## Authentication

### JWT (JSON Web Tokens)

#### Access Token
- Duração: 30 minutos
- Contém: user_id, organization_id, role
- Assinatura: HS256 com secret key

#### Refresh Token
- Duração: 7 dias
- Armazenado: HTTP-only cookie
- Revogável: blacklist no Redis

#### Implementação

```python
# application/authentication/jwt_handler.py
from datetime import datetime, timedelta
import jwt
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = os.getenv("JWT_SECRET_KEY")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
REFRESH_TOKEN_EXPIRE_DAYS = 7

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire, "type": "access"})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def create_refresh_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    to_encode.update({"exp": expire, "type": "refresh"})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None
```

### Password Requirements

- Mínimo 12 caracteres
- Pelo menos 1 letra maiúscula
- Pelo menos 1 letra minúscula
- Pelo menos 1 número
- Pelo menos 1 caractere especial
- Não pode conter nome do usuário

### 2FA (Two-Factor Authentication) - Fase 3

- TOTP (Time-based One-Time Password)
- Backup codes
- SMS como fallback

## Authorization

### RBAC (Role-Based Access Control)

#### Roles
- **owner**: Acesso total à organização
- **admin**: Gerencia projetos e usuários
- **member**: Acesso limitado aos projetos atribuídos

#### Permissions

| Role | Projects | Assets | Workflows | Jobs | Billing |
|---|---|---|---|---|---|
| owner | CRUD | CRUD | CRUD | CRUD | Full |
| admin | CRUD | CRUD | CRUD | CRUD | Read |
| member | Read assigned | Read assigned | Read assigned | Create | None |

#### Implementação

```python
# application/authentication/permissions.py
from functools import wraps
from fastapi import HTTPException, status

def require_role(*roles):
    def decorator(func):
        @wraps(func)
        async def wrapper(current_user, *args, **kwargs):
            if current_user["role"] not in roles:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Insufficient permissions"
                )
            return await func(current_user, *args, **kwargs)
        return wrapper
    return decorator

# Uso
@router.post("/projects")
@require_role("owner", "admin")
async def create_project(...):
    ...
```

### Multi-Tenant Isolation

#### Row-Level Security (PostgreSQL)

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

#### Application-Level Isolation (SQLite)

```python
# Todo query deve incluir organization_id
def list_projects(user_id: str, organization_id: str):
    return db.query(Project).filter(
        Project.organization_id == organization_id
    ).all()
```

## Data Protection

### Encryption at Rest

#### Database
- PostgreSQL: TDE (Transparent Data Encryption)
- SQLite: Criptografia de arquivo (opcional)

#### Storage
- Local: BitLocker (Windows) / LUKS (Linux)
- S3: Server-side encryption (AES-256)

#### Secrets
- AWS Secrets Manager ou HashiCorp Vault
- Variáveis de ambiente (desenvolvimento)

### Encryption in Transit

#### TLS 1.3
- Certificado SSL/TLS
- HSTS habilitado
- HTTP redirecionado para HTTPS

#### API Communication
- HTTPS obrigatório
- Certificate pinning (mobile app)

### Sensitive Data

#### PII (Personally Identifiable Information)
- Email: criptografado
- Nome: opcionalmente criptografado
- Endereço: não coletado (MVP)

#### API Keys
- Nunca em código
- Sempre em variáveis de ambiente
- Rotação periódica

#### Implementação

```python
# infrastructure/security/encryption.py
from cryptography.fernet import Fernet

class EncryptionService:
    def __init__(self, key: str):
        self.cipher = Fernet(key)
    
    def encrypt(self, data: str) -> str:
        return self.cipher.encrypt(data.encode()).decode()
    
    def decrypt(self, encrypted_data: str) -> str:
        return self.cipher.decrypt(encrypted_data.encode()).decode()
```

## Network Security

### Firewall

#### Local
- Windows Firewall habilitado
- Apenas portas necessárias abertas

#### Cloud
- Security Groups (AWS)
- Network ACLs
- VPC isolada

### Rate Limiting

#### API
- 100 requests/minuto por usuário
- 1000 requests/minuto por organização

#### Implementação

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

### DDoS Protection

#### Cloud
- AWS Shield
- Cloudflare

#### Local
- Nginx rate limiting
- Fail2Ban

## Infrastructure Security

### Container Security (Fase 3)

#### Docker
- Imagens oficiais apenas
- Scan de vulnerabilidades (Trivy)
- Não executar como root
- Read-only filesystem quando possível

#### Kubernetes
- Pod Security Policies
- Network policies
- Secrets encryption

### Server Security

#### Updates
- Atualizações automáticas de segurança
- Patch management

#### SSH
- Chaves SSH apenas (sem senha)
- Porta não padrão
- Fail2Ban

### Monitoring

#### Security Events
- Tentativas de login falhas
- Acesso não autorizado
- Mudanças de permissão

#### Alertas
- Slack / PagerDuty
- Email

## Compliance

### GDPR (Europa)

#### Direitos do Usuário
- Direito ao acesso
- Direito à correção
- Direito ao esquecimento
- Direito à portabilidade

#### Implementação

```python
# application/services/gdpr_service.py
class GDPRService:
    def export_user_data(self, user_id: str) -> dict:
        # Coletar todos os dados do usuário
        return {
            "user": user_repo.get(user_id),
            "projects": project_repo.list_by_user(user_id),
            "assets": asset_repo.list_by_user(user_id),
            # ...
        }
    
    def delete_user_data(self, user_id: str):
        # Soft delete (marcar como deletado)
        # Hard delete após período de retenção
        user_repo.soft_delete(user_id)
```

### LGPD (Brasil)

#### Consentimento
- Consentimento explícito
- Finalidade específica
- Revogação a qualquer momento

#### Implementação

```python
# database/schema.sql
ALTER TABLE users ADD COLUMN consent_timestamp TIMESTAMP;
ALTER TABLE users ADD COLUMN consent_data JSONB;
```

## Audit Logging

### O que Logar

- Login/logout
- Criação/deleção de recursos
- Mudanças de permissão
- Acesso a dados sensíveis

### Formato

```json
{
  "timestamp": "2026-07-08T03:00:00Z",
  "user_id": "uuid",
  "action": "create_project",
  "resource": "project",
  "resource_id": "uuid",
  "ip_address": "192.168.1.1",
  "user_agent": "Mozilla/5.0...",
  "success": true
}
```

### Retenção

- Logs de segurança: 90 dias
- Logs de auditoria: 1 ano
- Logs de aplicação: 30 dias

## Vulnerability Management

### Scanning

#### Dependências
- `pip-audit` (Python)
- `npm audit` (se houver frontend)

#### Containers
- Trivy
- Snyk

#### Code
- Bandit (Python)
- Semgrep

### Patch Management

- Atualizações automáticas de segurança
- Testes antes de deploy
- Rollback plan

## Best Practices

### Development
- Nunca commitar secrets
- Usar `.env` files
- `.gitignore` completo

### Production
- Secrets em vault
- HTTPS obrigatório
- Backups criptografados
- Monitoramento 24/7

### Incident Response

1. Detectar
2. Conter
3. Erradicar
4. Recuperar
5. Post-mortem

## Checklist de Segurança

### Antes do Deploy
- [ ] Secrets removidos do código
- [ ] HTTPS configurado
- [ ] Rate limiting habilitado
- [ ] Firewall configurado
- [ ] Backup criptografado
- [ ] Logs estruturados
- [ ] Monitoramento configurado

### Pós-Deploy
- [ ] Penetration test
- [ ] Security audit
- [ ] Load testing
- [ ] Disaster recovery test

## Referências

- OWASP Top 10
- CIS Benchmarks
- NIST Cybersecurity Framework
