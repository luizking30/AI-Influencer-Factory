const API_BASE = ''

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || `HTTP ${response.status}`)
  }

  return response.json()
}

export const api = {
  health: () => request('/health'),
  listCharacters: () => request('/characters/'),
  createCharacter: (data) => request('/characters/', { method: 'POST', body: JSON.stringify(data) }),
  updateCharacter: (id, data) => request(`/characters/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCharacter: (id) => request(`/characters/${id}`, { method: 'DELETE' }),
  chatCreateCharacter: (messages) => request('/characters/chat/create', { method: 'POST', body: JSON.stringify({ messages }) }),
  generateBasePortrait: (id, nude = false) => request(`/characters/${id}/generate-base${nude ? '?nude=true' : ''}`, { method: 'POST' }),
  getAvatarUrl: (id) => `/characters/${id}/avatar`,
  sendChat: (data) => request('/chat/', { method: 'POST', body: JSON.stringify(data) }),
  cancelJob: (jobId) => request(`/chat/cancel/${jobId}`, { method: 'POST' }),
  listAssets: (characterId) => request(`/assets/?character_id=${characterId}`),
  deleteAsset: (id) => request(`/assets/${id}`, { method: 'DELETE' }),
  listActiveGenerations: () => request('/generations/active'),
  listRecentGenerations: () => request('/generations/recent'),
}
