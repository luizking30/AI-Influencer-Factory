import { Modal, Badge } from './ui'

export default function ImageViewer({ asset, onClose }) {
  return (
    <Modal
      open={!!asset}
      onClose={onClose}
      title={asset?.scenario ?? 'Imagem'}
      footer={
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-200 rounded-lg text-sm hover:bg-gray-300 transition-colors"
        >
          Fechar
        </button>
      }
    >
      {asset && (
        <div className="space-y-3">
          <img
            src={`/assets/${asset.id}`}
            alt={asset.scenario}
            className="w-full rounded-lg"
          />
          <div className="space-y-1 text-sm text-gray-600">
            <p><span className="font-medium">Cenário:</span> {asset.scenario}</p>
            <p><span className="font-medium">Prompt:</span></p>
            <p className="text-xs bg-gray-50 p-2 rounded font-mono break-all">{asset.prompt}</p>
          </div>
        </div>
      )}
    </Modal>
  )
}
