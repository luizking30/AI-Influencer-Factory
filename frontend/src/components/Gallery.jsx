import { RefreshCw, ImageIcon } from 'lucide-react'
import { Button, EmptyState } from './ui'
import { useState } from 'react'
import ImageViewer from './ImageViewer'

export default function Gallery({ assets, onRefresh }) {
  const [selected, setSelected] = useState(null)

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900">Galeria</h2>
        <Button variant="ghost" size="sm" icon={RefreshCw} onClick={onRefresh}>
          Atualizar
        </Button>
      </div>

      {assets.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="Nenhuma imagem gerada"
          description="As imagens geradas aparecerão aqui."
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 overflow-y-auto">
          {assets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => setSelected(asset)}
              className="border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
            >
              <img
                src={`/assets/${asset.id}`}
                alt={`Asset ${asset.id}`}
                className="w-full h-40 object-cover"
              />
              <div className="p-2 text-xs text-gray-600">
                <p className="font-medium truncate">{asset.scenario}</p>
                <p className="truncate text-gray-400" title={asset.prompt}>{asset.prompt}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <ImageViewer asset={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
