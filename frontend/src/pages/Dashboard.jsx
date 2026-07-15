import { useEffect, useState, useRef } from 'react'
import { Pencil, Sparkles } from 'lucide-react'
import { api } from '../api'
import { useToast } from '../context/ToastContext'
import { useGeneration } from '../context/GenerationContext'
import { Card, Button, Modal, Spinner } from '../components/ui'
import Sidebar from '../components/Sidebar'
import CharacterForm from '../components/CharacterForm'
import Chat from '../components/Chat'
import ChatCreator from '../components/ChatCreator'
import Gallery from '../components/Gallery'

function Dashboard() {
  const { success, error } = useToast()
  const { isGenerating } = useGeneration()
  const [characters, setCharacters] = useState([])
  const [selected, setSelected] = useState(null)
  const [editing, setEditing] = useState(false)
  const [creatingWithAI, setCreatingWithAI] = useState(false)
  const [assets, setAssets] = useState([])
  const [lastResult, setLastResult] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [baseGenId, setBaseGenId] = useState(null)

  const loadCharacters = async () => {
    try {
      const data = await api.listCharacters()
      setCharacters(data)
    } catch (err) {
      error('Erro ao carregar personagens: ' + err.message)
    }
  }

  const loadAssets = async (characterId) => {
    try {
      const data = await api.listAssets(characterId)
      setAssets(data)
    } catch (err) {
      error('Erro ao carregar imagens: ' + err.message)
    }
  }

  useEffect(() => {
    loadCharacters()
  }, [])

  useEffect(() => {
    if (selected) {
      loadAssets(selected.id)
    } else {
      setAssets([])
    }
  }, [selected, lastResult])

  const wasGeneratingBase = useRef(false)

  useEffect(() => {
    const currentlyGenerating = baseGenId && isGenerating(baseGenId)
    if (currentlyGenerating) {
      wasGeneratingBase.current = true
    }
    if (wasGeneratingBase.current && baseGenId && !currentlyGenerating) {
      wasGeneratingBase.current = false
      loadCharacters()
      if (selected?.id === baseGenId) {
        api.listCharacters().then((data) => {
          const found = data.find((c) => c.id === baseGenId)
          if (found) setSelected(found)
        })
      }
      success('Foto base gerada com sucesso!')
      setBaseGenId(null)
    }
  }, [baseGenId, isGenerating])

  const generatingBase = baseGenId ? isGenerating(baseGenId) : false

  const generateBaseForCharacter = async (characterId, nude = false) => {
    setBaseGenId(characterId)
    try {
      await api.generateBasePortrait(characterId, nude)
    } catch (err) {
      error('Erro ao gerar foto base: ' + err.message)
      setBaseGenId(null)
    }
  }

  const handleSave = async (form) => {
    try {
      if (selected && editing) {
        await api.updateCharacter(selected.id, form)
        success('Personagem atualizado com sucesso!')
      } else {
        const created = await api.createCharacter(form)
        success('Personagem criado! Gerando foto base...')
        setEditing(false)
        await loadCharacters()
        setSelected(created)
        generateBaseForCharacter(created.id)
        return
      }
      setEditing(false)
      await loadCharacters()
      const updated = characters.find((c) => c.id === selected.id)
      if (updated) {
        setSelected({ ...updated, ...form })
      }
    } catch (err) {
      error('Erro ao salvar: ' + err.message)
    }
  }

  const handleAICreated = async (created) => {
    setCreatingWithAI(false)
    success('Personagem criado com IA! Gerando foto base...')
    await loadCharacters()
    setSelected(created)
    generateBaseForCharacter(created.id)
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await api.deleteCharacter(deleteTarget.id)
      if (selected?.id === deleteTarget.id) setSelected(null)
      await loadCharacters()
      success('Personagem excluído.')
    } catch (err) {
      error('Erro ao excluir: ' + err.message)
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleImageGenerated = (result) => {
    setLastResult(result)
    success('Imagem gerada com sucesso!')
  }

  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI Influencer Factory</h1>
        <p className="text-gray-500 text-sm">v1.0 — Gere avatares consistentes com IA local</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
        <div className="lg:col-span-3">
          <Card className="h-full">
            <Sidebar
              characters={characters}
              selected={selected}
              creatingWithAI={creatingWithAI}
              onSelect={(c) => { setSelected(c); setEditing(false); setCreatingWithAI(false) }}
              onCreate={() => { setSelected(null); setEditing(true); setCreatingWithAI(false) }}
              onCreateWithAI={() => { setSelected(null); setEditing(false); setCreatingWithAI(true) }}
              onDelete={(c) => setDeleteTarget(c)}
            />
          </Card>
        </div>

        <div className="lg:col-span-6">
          <Card className="h-full">
            {creatingWithAI ? (
              <ChatCreator
                onCreated={handleAICreated}
                onCancel={() => setCreatingWithAI(false)}
              />
            ) : editing ? (
              <CharacterForm
                character={selected}
                onSave={handleSave}
                onCancel={() => setEditing(false)}
              />
            ) : (
              <>
                <Chat character={selected} onImageGenerated={handleImageGenerated} />
                {selected && (
                  <div className="mt-3 pt-3 border-t border-gray-200 flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Pencil}
                      onClick={() => setEditing(true)}
                    >
                      Editar {selected.name}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Sparkles}
                      disabled={generatingBase}
                      onClick={() => generateBaseForCharacter(selected.id, true)}
                    >
                      {generatingBase ? 'Gerando...' : 'Gerar base nude'}
                    </Button>
                  </div>
                )}
              </>
            )}
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="h-full">
            <Gallery
              assets={assets}
              onRefresh={() => selected && loadAssets(selected.id)}
            />
          </Card>
        </div>
      </div>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Excluir personagem"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDeleteTarget(null)}>
              Cancelar
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Excluir
            </Button>
          </>
        }
      >
        <p className="text-sm text-gray-600">
          Tem certeza que deseja excluir <strong>{deleteTarget?.name}</strong>?
          Todas as imagens geradas também serão removidas.
        </p>
      </Modal>
    </div>
  )
}

export default Dashboard
