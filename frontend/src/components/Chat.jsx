import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, MessageSquare, Clock, Brain, Zap, MessageCircle, X } from 'lucide-react'
import { api } from '../api'
import { Button, Badge, EmptyState, Spinner } from './ui'
import { useGeneration } from '../context/GenerationContext'

const suggestions = [
  'Na praia ao pôr do sol',
  'No setup gamer com luz neon',
  'Com roupa profissional no escritório',
  'Usando vestido vermelho numa festa',
]

const MODES = [
  { key: 'direct', label: 'Direto', icon: Zap, color: 'green' },
  { key: 'llm', label: 'LLM', icon: Brain, color: 'purple' },
  { key: 'conversation', label: 'Conversa', icon: MessageCircle, color: 'blue' },
]

export default function Chat({ character, onImageGenerated }) {
  const [message, setMessage] = useState('')
  const [mode, setMode] = useState('direct')
  const [histories, setHistories] = useState({})
  const [aiThinking, setAiThinking] = useState(false)
  const { isGenerating, getActiveForCharacter, recent } = useGeneration()
  const processedJobs = useRef(new Set())

  const history = histories[character?.id] || []
  const loading = isGenerating(character?.id)
  const activeGen = getActiveForCharacter(character?.id)
  const elapsed = activeGen?.elapsed || 0

  const scrollRef = useRef(null)

  const setHistory = (updater) => {
    setHistories((prev) => {
      const current = prev[character?.id] || []
      const next = typeof updater === 'function' ? updater(current) : updater
      return { ...prev, [character?.id]: next }
    })
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history, loading, aiThinking])

  useEffect(() => {
    if (!character) return
    for (const job of recent) {
      if (processedJobs.current.has(job.id)) continue
      if (job.character_id !== character.id) continue

      processedJobs.current.add(job.id)

      if (job.status === 'done' && job.result?.image_url) {
        setHistory((prev) => [
          ...prev,
          {
            type: 'bot',
            image_url: job.result.image_url,
            scenario: job.result.scenario || job.message,
            prompt: job.result.prompt || '',
            model_used: job.result.model_used,
          },
        ])
        onImageGenerated?.(job.result)
      } else if (job.status === 'error') {
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: job.error || 'Erro na geração' },
        ])
      }
    }
  }, [recent, character, onImageGenerated])

  if (!character) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="Selecione um personagem"
        description="Escolha um personagem na lista à esquerda para começar a gerar imagens."
      />
    )
  }

  const hasRef = !!character.reference_image_path

  const buildLlmHistory = () => {
    return history
      .filter((item) => item.type === 'user' || item.type === 'ai')
      .map((item) => ({
        role: item.type === 'user' ? 'user' : 'assistant',
        content: item.text,
      }))
  }

  const handleSubmit = async (e, presetMessage) => {
    e?.preventDefault()
    const msg = (presetMessage ?? message).trim()
    if (!msg || loading || aiThinking) return

    setMessage('')
    setHistory((prev) => [...prev, { type: 'user', text: msg }])

    if (mode === 'conversation') {
      setAiThinking(true)
      try {
        const result = await api.sendChat({
          character_id: character.id,
          message: msg,
          mode: 'conversation',
          history: buildLlmHistory(),
        })
        setAiThinking(false)

        if (!result.success) {
          setHistory((prev) => [
            ...prev,
            { type: 'error', text: result.error || 'Erro desconhecido' },
          ])
          return
        }

        if (result.type === 'chat' && result.ai_message) {
          setHistory((prev) => [...prev, { type: 'ai', text: result.ai_message }])
        } else if (result.type === 'generate' && result.ai_message) {
          setHistory((prev) => [...prev, { type: 'ai', text: result.ai_message }])
        }
      } catch (err) {
        setAiThinking(false)
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: err.message },
        ])
      }
    } else {
      try {
        const result = await api.sendChat({
          character_id: character.id,
          message: msg,
          mode: mode,
        })
        if (!result.success) {
          setHistory((prev) => [
            ...prev,
            { type: 'error', text: result.error || 'Erro desconhecido' },
          ])
        }
      } catch (err) {
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: err.message },
        ])
      }
    }
  }

  const handleCancel = async () => {
    if (!activeGen) return
    try {
      await api.cancelJob(activeGen.id)
    } catch (err) {
      console.error('Cancel failed:', err)
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900">Chat com {character.name}</h2>
        <Badge variant={hasRef ? 'purple' : 'primary'}>
          {hasRef ? 'Kontext' : 'Dev'}
        </Badge>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-3 mb-3 min-h-[200px]"
      >
        {history.length === 0 && !loading && !aiThinking && (
          <div className="text-center py-8">
            <Sparkles className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400">
              {mode === 'conversation'
                ? 'Converse com a IA para descrever o que quer gerar.'
                : 'Digite o que você quer ver ou clique numa sugestão abaixo.'}
            </p>
          </div>
        )}

        {history.map((item, i) => {
          if (item.type === 'user') {
            return (
              <div key={i} className="flex justify-end">
                <div className="bg-blue-600 text-white px-3 py-2 rounded-lg rounded-br-sm max-w-[80%] text-sm">
                  {item.text}
                </div>
              </div>
            )
          }
          if (item.type === 'ai') {
            return (
              <div key={i} className="flex justify-start">
                <div className="bg-blue-50 border border-blue-200 text-blue-900 px-3 py-2 rounded-lg rounded-bl-sm max-w-[80%] text-sm">
                  {item.text}
                </div>
              </div>
            )
          }
          if (item.type === 'error') {
            return (
              <div key={i} className="flex justify-start">
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm max-w-[80%]">
                  {item.text}
                </div>
              </div>
            )
          }
          return (
            <div key={i} className="flex justify-start">
              <div className="bg-gray-100 px-3 py-2 rounded-lg rounded-bl-sm max-w-[80%] space-y-2">
                {item.image_url && (
                  <img
                    src={item.image_url}
                    alt={item.scenario}
                    className="rounded-md w-full"
                  />
                )}
                <div className="text-xs text-gray-500 space-y-0.5">
                  <p><span className="font-medium">Cenário:</span> {item.scenario}</p>
                  <p className="truncate" title={item.prompt}>
                    <span className="font-medium">Prompt:</span> {item.prompt}
                  </p>
                  {item.model_used && (
                    <Badge variant={item.model_used === 'kontext' ? 'purple' : 'primary'}>
                      {item.model_used === 'kontext' ? 'FLUX.1 Kontext' : 'FLUX.1 Dev'}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          )
        })}

        {aiThinking && (
          <div className="flex justify-start">
            <div className="bg-blue-50 border border-blue-200 px-4 py-3 rounded-lg flex items-center gap-3">
              <Spinner size="sm" />
              <span className="text-sm text-blue-600">IA pensando...</span>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-3 rounded-lg flex items-center gap-3">
              <Spinner size="sm" />
              <span className="text-sm text-gray-500">Gerando imagem...</span>
              <span className="flex items-center gap-1 text-xs text-gray-400 font-mono">
                <Clock className="w-3 h-3" />
                {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
              </span>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Cancelar geração"
              >
                <X className="w-3.5 h-3.5" />
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-2">
        <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
          <div className="flex rounded-lg border border-gray-300 overflow-hidden">
            {MODES.map((m) => {
              const Icon = m.icon
              const active = mode === m.key
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMode(m.key)}
                  className={`flex items-center gap-1 px-2 py-1.5 text-[10px] font-medium transition-colors ${
                    active
                      ? m.color === 'green' ? 'bg-green-500 text-white'
                      : m.color === 'purple' ? 'bg-purple-500 text-white'
                      : 'bg-blue-500 text-white'
                    : 'bg-white text-gray-500 hover:bg-gray-50'
                  }`}
                  title={m.label}
                >
                  <Icon className="w-3 h-3" />
                </button>
              )
            })}
          </div>
          <span className="text-[10px] font-medium text-gray-500">
            {MODES.find((m) => m.key === mode)?.label}
          </span>
        </div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            mode === 'conversation'
              ? 'Converse com a IA...'
              : 'Ex: Luna na praia ao pôr do sol'
          }
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={loading || aiThinking}
        />
        <Button
          type="submit"
          variant="primary"
          icon={Send}
          loading={loading || aiThinking}
          disabled={!message.trim()}
        >
          Enviar
        </Button>
      </form>

      {mode !== 'conversation' && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={(e) => handleSubmit(e, s)}
              disabled={loading || aiThinking}
              className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
