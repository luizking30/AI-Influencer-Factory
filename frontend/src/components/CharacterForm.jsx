import { useState, useEffect } from 'react'
import { Save, X } from 'lucide-react'
import { Button, Input, Textarea } from './ui'

const emptyForm = {
  name: '',
  age: 26,
  nationality: 'Brazilian',
  gender: 'female',
  hair: 'long brown wavy hair',
  eyes: 'brown eyes',
  skin: 'medium skin tone, natural skin texture',
  style: 'casual gamer, authentic, approachable',
  personality: 'energetic, friendly, tech-savvy, optimistic',
  default_prompt: '',
}

export default function CharacterForm({ character, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (character) {
      const { reference_image_path, ...rest } = character
      setForm(rest)
    } else {
      setForm(emptyForm)
    }
  }, [character])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">
        {character ? 'Editar Personagem' : 'Novo Personagem'}
      </h2>

      <Input
        label="Nome"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Ex: Luna"
        required
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Idade"
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
        />
        <Input
          label="Nacionalidade"
          name="nationality"
          value={form.nationality}
          onChange={handleChange}
        />
      </div>

      <Input
        label="Gênero"
        name="gender"
        value={form.gender}
        onChange={handleChange}
      />

      <Input
        label="Cabelo"
        name="hair"
        value={form.hair}
        onChange={handleChange}
        placeholder="Ex: long brown wavy hair"
      />

      <Input
        label="Olhos"
        name="eyes"
        value={form.eyes}
        onChange={handleChange}
      />

      <Input
        label="Pele"
        name="skin"
        value={form.skin}
        onChange={handleChange}
      />

      <Input
        label="Estilo"
        name="style"
        value={form.style}
        onChange={handleChange}
      />

      <Input
        label="Personalidade"
        name="personality"
        value={form.personality}
        onChange={handleChange}
      />

      <Textarea
        label="Prompt de identidade (opcional)"
        name="default_prompt"
        value={form.default_prompt}
        onChange={handleChange}
        placeholder="Prompt base que descreve a personagem para o FLUX"
        rows={2}
      />

      <div className="flex gap-2 pt-2">
        <Button type="submit" variant="primary" icon={Save}>
          Salvar
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" icon={X} onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}
