import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Check, X } from 'lucide-react'
import { api } from '../api'
import { Button, Spinner } from './ui'

export default function ChatCreator({ onCreated, onCancel }) {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([
    {
      type: 'bot',
      text: 'Ola! Vou te ajudar a criar uma personagem. Qual o nome dela?',
    },
  ])
  const [conversation, setConversation] = useState([])
  const [pendingCharacter, setPendingCharacter] = useState(null)

  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history, loading])

  const handleSubmit = async (e, presetMessage) => {
    e?.preventDefault()
    const msg = (presetMessage ?? message).trim()
    if (!msg || loading) return

    setLoading(true)
    setMessage('')

    const newConversation = [...conversation, { role: 'user', content: msg }]
    setConversation(newConversation)
    setHistory((prev) => [...prev, { type: 'user', text: msg }])

    try {
      const result = await api.chatCreateCharacter(newConversation)

      if (result.action === 'create' && result.character) {
        setPendingCharacter(result.character)
        setHistory((prev) => [
          ...prev,
          {
            type: 'bot',
            text: `Perfeito! Vou criar ${result.character.name}. Confirma os dados abaixo?`,
            character: result.character,
          },
        ])
      } else {
        const botMessage = result.message || 'Pode me dizer mais?'
        setConversation([...newConversation, { role: 'assistant', content: botMessage }])
        setHistory((prev) => [...prev, { type: 'bot', text: botMessage }])
      }
    } catch (err) {
      setHistory((prev) => [
        ...prev,
        { type: 'error', text: err.message },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleConfirm = async () => {
    if (!pendingCharacter) return
    setLoading(true)
    try {
      const created = await api.createCharacter(pendingCharacter)
      setHistory((prev) => [
        ...prev,
        { type: 'bot', text: `${created.name} criada com sucesso!` },
      ])
      onCreated?.(created)
    } catch (err) {
      setHistory((prev) => [
        ...prev,
        { type: 'error', text: 'Erro ao criar: ' + err.message },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleReject = () => {
    setPendingCharacter(null)
    setHistory((prev) => [
      ...prev,
      { type: 'user', text: 'Não, quero ajustar' },
      { type: 'bot', text: 'Sem problema! O que você quer mudar?' },
    ])
    setConversation((prev) => [
      ...prev,
      { role: 'user', content: 'Não, quero ajustar' },
      { role: 'assistant', content: 'Sem problema! O que você quer mudar?' },
    ])
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-500" />
          Criar Personagem com IA
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-3 mb-3 min-h-[200px]"
      >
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
                <p className="text-sm text-gray-700">{item.text}</p>
                {item.character && (
                  <div className="mt-2 p-3 bg-white rounded-md border border-gray-200 space-y-1">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                      {item.character.name && (
                        <p><span className="font-medium">Nome:</span> {item.character.name}</p>
                      )}
                      {item.character.age && (
                        <p><span className="font-medium">Idade:</span> {item.character.age}</p>
                      )}
                      {item.character.nationality && (
                        <p><span className="font-medium">Nacionalidade:</span> {item.character.nationality}</p>
                      )}
                      {item.character.gender && (
                        <p><span className="font-medium">Gênero:</span> {item.character.gender}</p>
                      )}
                      {item.character.hair && (
                        <p><span className="font-medium">Cabelo:</span> {item.character.hair}</p>
                      )}
                      {item.character.eyes && (
                        <p><span className="font-medium">Olhos:</span> {item.character.eyes}</p>
                      )}
                      {item.character.skin && (
                        <p><span className="font-medium">Pele:</span> {item.character.skin}</p>
                      )}
                      {item.character.style && (
                        <p><span className="font-medium">Estilo:</span> {item.character.style}</p>
                      )}
                      {item.character.personality && (
                        <p><span className="font-medium">Personalidade:</span> {item.character.personality}</p>
                      )}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Button
                        variant="success"
                        size="sm"
                        icon={Check}
                        onClick={handleConfirm}
                        loading={loading}
                      >
                        Confirmar
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={X}
                        onClick={handleReject}
                      >
                        Ajustar
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-3 rounded-lg flex items-center gap-2">
              <Spinner size="sm" />
              <span className="text-sm text-gray-500">Pensando...</span>
            </div>
          </div>
        )}
      </div>

      {!pendingCharacter && (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Responda a IA..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          />
          <Button
            type="submit"
            variant="primary"
            icon={Send}
            loading={loading}
            disabled={!message.trim()}
          >
            Enviar
          </Button>
        </form>
      )}
    </div>
  )
}
