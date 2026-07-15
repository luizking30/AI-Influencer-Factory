import { UserPlus, Trash2, User, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import { Button, EmptyState } from './ui'
import { api } from '../api'

export default function Sidebar({ characters, selected, onSelect, onCreate, onCreateWithAI, onDelete, creatingWithAI }) {
  return (
    <div className="flex flex-col h-full">
      <Button
        variant="success"
        icon={UserPlus}
        onClick={onCreate}
        className="w-full mb-2"
      >
        Novo Personagem
      </Button>

      <Button
        variant="primary"
        icon={Sparkles}
        onClick={onCreateWithAI}
        className="w-full mb-3"
      >
        Criar com IA
      </Button>

      {characters.length === 0 && !creatingWithAI ? (
        <EmptyState
          icon={User}
          title="Nenhum personagem criado"
          description="Clique em 'Novo Personagem' para começar."
        />
      ) : (
        <ul className="space-y-1 overflow-y-auto">
          {creatingWithAI && (
            <li
              className="p-3 rounded-lg bg-purple-50 border border-purple-200 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 border border-purple-200">
                <Sparkles className="w-5 h-5 text-purple-500" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-purple-900">Criar com IA</p>
                <p className="text-xs text-purple-500 truncate">Chat de criação ativo</p>
              </div>
            </li>
          )}
          {characters.map((c) => (
            <li
              key={c.id}
              onClick={() => onSelect(c)}
              className={clsx(
                'p-3 rounded-lg cursor-pointer flex items-center gap-3 transition-colors',
                selected?.id === c.id
                  ? 'bg-blue-50 border border-blue-200'
                  : 'hover:bg-gray-50 border border-transparent'
              )}
            >
              {c.reference_image_path ? (
                <img
                  src={api.getAvatarUrl(c.id)}
                  alt={c.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-gray-200"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 border border-gray-200">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-gray-900 truncate">{c.name}</p>
                <p className="text-xs text-gray-500 truncate">
                  {c.age && `${c.age} anos`}
                  {c.age && c.nationality && ' · '}
                  {c.nationality}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(c)
                }}
                className="flex-shrink-0 ml-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
