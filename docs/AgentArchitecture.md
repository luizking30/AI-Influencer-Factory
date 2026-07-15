# Agent Architecture — AI Influencer Factory

> **Nota:** A v1.0 atual não possui Agent Layer. Este documento descreve a **visão futura (v3.0 SaaS)** onde agentes automatizam a criação de conteúdo end-to-end.

## Visão Geral

Agent Layer orquestra agentes de IA que automatizam a criação de conteúdo end-to-end. Em vez de operação manual, o usuário solicita "Crie 10 vídeos da personagem Luna para Shopee hoje" e o sistema executa todo o pipeline.

## Estrutura

```
scripts/agents/
├── __init__.py
├── base_agent.py
├── content_strategist_agent.py
├── script_writer_agent.py
├── prompt_engineer_agent.py
├── quality_reviewer_agent.py
├── analytics_agent.py
└── optimization_agent.py
```

## 6 Agentes

### 1. Content Strategist Agent

**Responsabilidade:** Planejar calendário editorial e escolher tópicos.

**Entrada:**
- Objetivo (ex: "aumentar vendas Shopee")
- Público-alvo
- Tendências do mercado
- Histórico de performance

**Saída:**
- Calendário de conteúdo
- Tópicos por dia
- Plataformas prioritárias

**Exemplo:**
```python
class ContentStrategistAgent(BaseAgent):
    def plan_week(self, objective: str, audience: dict) -> List[ContentPlan]:
        # Analisa tendências
        trends = self.analyze_trends()
        
        # Consulta histórico
        history = self.get_performance_history()
        
        # Gera plano
        plan = [
            ContentPlan(
                day="monday",
                type="review",
                topic="RTX 4060 review",
                platform="tiktok"
            ),
            ContentPlan(
                day="tuesday",
                type="promotion",
                topic="Shopee flash sale",
                platform="instagram"
            ),
            # ...
        ]
        
        return plan
```

**LLM Usado:** Ollama (Llama 3.1 70B) ou Claude API

---

### 2. Script Writer Agent

**Responsabilidade:** Escrever roteiros para vídeos.

**Entrada:**
- Tópico
- Personagem (Character Bible)
- Tom de voz
- Duração desejada

**Saída:**
- Roteiro completo
- Timestamps
- Instruções de emoção

**Exemplo:**
```python
class ScriptWriterAgent(BaseAgent):
    def write_script(self, topic: str, character: Character, duration: int) -> Script:
        prompt = f"""
        Escreva um roteiro de {duration} segundos sobre {topic}.
        
        Personagem: {character.name}
        Personalidade: {character.personality}
        Tom: {character.tone}
        Frases características: {character.catchphrases}
        
        Formato:
        [00:00-00:05] Hook
        [00:05-00:20] Conteúdo principal
        [00:20-00:30] Call-to-action
        """
        
        script = self.llm.generate(prompt)
        return Script.parse(script)
```

**LLM Usado:** Ollama (Llama 3.1 70B) ou Claude API

---

### 3. Prompt Engineer Agent

**Responsabilidade:** Gerar prompts otimizados para engines de IA.

**Entrada:**
- Roteiro
- Cenário desejado
- Personagem
- Engine (Flux, SDXL, etc.)

**Saída:**
- Prompt positivo
- Negative prompt
- Parâmetros (CFG scale, steps, seed)

**Exemplo:**
```python
class PromptEngineerAgent(BaseAgent):
    def generate_image_prompt(self, script: Script, scene: str, character: Character) -> Prompt:
        prompt = f"""
        Gere um prompt para FLUX.1 Dev.
        
        Cenário: {scene}
        Personagem: {character.name}
        Aparência: {character.appearance}
        Estilo: {character.style}
        
        Roteiro: {script.text}
        
        FLUX usa linguagem natural (não tags).
        FLUX não usa negative prompt.
        
        Retorne:
        - Prompt em linguagem natural
        - CFG: 1.0
        - Guidance: 3.5
        - Steps: 20
        """
        
        result = self.llm.generate(prompt)
        return Prompt.from_llm(result)
```

**LLM Usado:** Ollama (Llama 3.1 70B) ou Claude API

---

### 4. Quality Reviewer Agent

**Responsabilidade:** Avaliar qualidade do output antes de publicar.

**Entrada:**
- Vídeo gerado
- Áudio
- Legendas
- Critérios de qualidade

**Saída:**
- Score de qualidade (0-10)
- Lista de problemas
- Aprovação/rejeição

**Exemplo:**
```python
class QualityReviewerAgent(BaseAgent):
    def review_video(self, video_path: str, criteria: dict) -> QualityReport:
        # Análise visual
        visual_score = self.check_visual_quality(video_path)
        
        # Sincronia lábios
        sync_score = self.check_lip_sync(video_path)
        
        # Áudio
        audio_score = self.check_audio_quality(video_path)
        
        # Legendas
        subtitle_score = self.check_subtitles(video_path)
        
        # Score geral
        overall_score = (visual_score + sync_score + audio_score + subtitle_score) / 4
        
        return QualityReport(
            overall_score=overall_score,
            visual_score=visual_score,
            sync_score=sync_score,
            audio_score=audio_score,
            subtitle_score=subtitle_score,
            approved=overall_score >= criteria.min_score,
            issues=self.detect_issues(video_path)
        )
```

**Modelos Usados:**
- Whisper (áudio)
- OpenCV (visual)
- Custom (sincronia)

---

### 5. Analytics Agent

**Responsabilidade:** Analisar performance de conteúdo e sugerir melhorias.

**Entrada:**
- Métricas de engajamento
- Histórico de vídeos
- Feedback do público

**Saída:**
- Insights
- Recomendações
- Tendências

**Exemplo:**
```python
class AnalyticsAgent(BaseAgent):
    def analyze_performance(self, project_id: str) -> AnalyticsReport:
        # Coletar dados
        videos = self.get_videos(project_id)
        metrics = self.get_metrics(videos)
        
        # Analisar padrões
        best_performing = self.find_best_performing(metrics)
        worst_performing = self.find_worst_performing(metrics)
        
        # Gerar insights
        insights = [
            f"Vícios de {best_performing.avg_duration}s performam melhor",
            f"Conteúdo do tipo {best_performing.type} tem 2x engajamento",
            f"Horário {best_performing.time} tem maior alcance"
        ]
        
        return AnalyticsReport(
            insights=insights,
            recommendations=self.generate_recommendations(insights),
            trends=self.detect_trends(metrics)
        )
```

**Modelos Usados:** Ollama (Llama 3.1 70B) ou Claude API

---

### 6. Optimization Agent

**Responsabilidade:** Otimizar parâmetros de engines baseado em benchmarks.

**Entrada:**
- Benchmarks históricos
- Configurações atuais
- Objetivos (velocidade vs qualidade)

**Saída:**
- Configurações otimizadas
- Recomendações de hardware
- Trade-offs

**Exemplo:**
```python
class OptimizationAgent(BaseAgent):
    def optimize_pipeline(self, benchmarks: List[Benchmark], objective: str) -> Config:
        if objective == "speed":
            # Priorizar velocidade
            config = self.optimize_for_speed(benchmarks)
        elif objective == "quality":
            # Priorizar qualidade
            config = self.optimize_for_quality(benchmarks)
        else:
            # Balanceado
            config = self.optimize_balanced(benchmarks)
        
        return config
```

**Modelos Usados:** Ollama (Llama 3.1 70B) ou Claude API

---

## Orquestração de Agentes

### Fluxo Completo

```
Usuário: "Crie 10 vídeos da Luna para Shopee esta semana"
  ↓
Content Strategist Agent
  → Plana calendário (10 tópicos)
  ↓
Para cada tópico:
  ↓
  Script Writer Agent
    → Escreve roteiro
    ↓
  Prompt Engineer Agent
    → Gera prompts para imagem
    → Gera prompts para voz
    ↓
  Pipeline (Image Engine → Voice Engine → Animation Engine)
    → Gera vídeo
    ↓
  Quality Reviewer Agent
    → Avalia qualidade
    → Se aprovado: continua
    → Se rejeitado: reprocessa
    ↓
  Publisher Engine
    → Agenda publicação
  ↓
Analytics Agent
  → Monitora performance
  ↓
Optimization Agent
  → Otimiza parâmetros
```

### Exemplo de Orquestrador

```python
class AgentOrchestrator:
    def __init__(self):
        self.content_strategist = ContentStrategistAgent()
        self.script_writer = ScriptWriterAgent()
        self.prompt_engineer = PromptEngineerAgent()
        self.quality_reviewer = QualityReviewerAgent()
        self.analytics = AnalyticsAgent()
        self.optimization = OptimizationAgent()
    
    def generate_weekly_content(self, request: ContentRequest):
        # Planejar
        plan = self.content_strategist.plan_week(
            objective=request.objective,
            audience=request.audience
        )
        
        results = []
        
        for content_plan in plan:
            # Escrever roteiro
            script = self.script_writer.write_script(
                topic=content_plan.topic,
                character=request.character,
                duration=content_plan.duration
            )
            
            # Gerar prompts
            image_prompt = self.prompt_engineer.generate_image_prompt(
                script=script,
                scene=content_plan.scene,
                character=request.character
            )
            
            # Executar pipeline
            video = self.pipeline.execute(
                script=script,
                image_prompt=image_prompt,
                character=request.character
            )
            
            # Quality control
            quality = self.quality_reviewer.review_video(
                video_path=video.path,
                criteria=request.quality_criteria
            )
            
            if quality.approved:
                results.append(video)
            else:
                # Re-processar
                video = self.pipeline.execute(
                    script=script,
                    image_prompt=image_prompt,
                    character=request.character,
                    retry=True
                )
                results.append(video)
        
        return results
```

## Base Agent

```python
from abc import ABC, abstractmethod
from typing import Any

class BaseAgent(ABC):
    def __init__(self, llm_client):
        self.llm = llm_client
    
    @abstractmethod
    def execute(self, input_data: Any) -> Any:
        pass
    
    def log(self, message: str):
        print(f"[{self.__class__.__name__}] {message}")
```

## Configuração de LLM

### Local (Ollama)

```python
import ollama

class OllamaClient:
    def __init__(self, model="llama3.1:70b"):
        self.model = model
    
    def generate(self, prompt: str) -> str:
        response = ollama.generate(model=self.model, prompt=prompt)
        return response['response']
```

### Cloud (Claude API)

```python
import anthropic

class ClaudeClient:
    def __init__(self, api_key: str, model="claude-3-5-sonnet-20241022"):
        self.client = anthropic.Anthropic(api_key=api_key)
        self.model = model
    
    def generate(self, prompt: str) -> str:
        response = self.client.messages.create(
            model=self.model,
            max_tokens=4096,
            messages=[{"role": "user", "content": prompt}]
        )
        return response.content[0].text
```

## Memória dos Agentes

### Short-term Memory
- Contexto da conversa atual
- Variáveis temporárias

### Long-term Memory
- Histórico de decisões
- Benchmarks
- Preferências do usuário

### Exemplo

```python
class AgentMemory:
    def __init__(self):
        self.short_term = {}
        self.long_term = {}
    
    def store(self, key: str, value: Any, memory_type: str = "short"):
        if memory_type == "short":
            self.short_term[key] = value
        else:
            self.long_term[key] = value
    
    def retrieve(self, key: str, memory_type: str = "short"):
        if memory_type == "short":
            return self.short_term.get(key)
        else:
            return self.long_term.get(key)
```

## Fase de Implementação

### Fase 2 (Manual)
- Agentes executados manualmente via CLI
- Sem orquestração automática

### Fase 3 (Automático)
- Orquestrador completo
- Job Queue integração
- Multi-agent colaboração

## Exemplo de Uso

```python
# Fase 2: Manual
strategist = ContentStrategistAgent()
plan = strategist.plan_week("aumentar vendas", {"age": "18-30", "interest": "tech"})

writer = ScriptWriterAgent()
script = writer.write_script("RTX 4060 review", luna, 30)

# Fase 3: Automático
orchestrator = AgentOrchestrator()
videos = orchestrator.generate_weekly_content(
    ContentRequest(
        objective="aumentar vendas",
        audience={"age": "18-30", "interest": "tech"},
        character=luna,
        quality_criteria={"min_score": 8.0}
    )
)
```

## Considerações

### Performance
- Agentes podem ser lentos (LLM inference)
- Cache de respostas frequentes
- Paralelização quando possível

### Custo
- LLM local: grátis (hardware)
- LLM cloud: pago por token
- Estratégia híbrida recomendada

### Qualidade
- Fine-tuning de LLMs para domínio específico
- Few-shot learning com exemplos
- Human-in-the-loop para validação
