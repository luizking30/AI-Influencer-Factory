import { Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { useGeneration } from '../context/GenerationContext'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function GenerationPanel() {
  const { active, recent } = useGeneration()

  if (active.length === 0 && recent.length === 0) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 max-w-sm">
      {active.slice().reverse().map((g) => (
        <div
          key={g.id}
          className="flex items-center gap-3 bg-white border border-blue-200 shadow-lg rounded-lg px-4 py-3"
        >
          <Loader2 className="w-5 h-5 text-blue-500 animate-spin flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {g.character_name}
            </p>
            <p className="text-xs text-gray-500 truncate">{g.message}</p>
          </div>
          <span className="flex items-center gap-1 text-xs text-gray-400 font-mono flex-shrink-0">
            <Clock className="w-3 h-3" />
            {formatTime(g.elapsed)}
          </span>
        </div>
      ))}

      {recent.map((g) => (
        <div
          key={g.id}
          className={`flex items-center gap-3 bg-white shadow-lg rounded-lg px-4 py-3 border ${
            g.status === 'done'
              ? 'border-green-200'
              : 'border-red-200'
          } animate-slide-in`}
        >
          {g.status === 'done' ? (
            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {g.character_name}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {g.status === 'done'
                ? `Imagem gerada em ${formatTime(g.elapsed)}`
                : `Erro: ${g.error || 'falha'}`}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
