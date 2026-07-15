import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react'
import { api } from '../api'

const GenerationContext = createContext(null)

export function GenerationProvider({ children }) {
  const [active, setActive] = useState([])
  const [recent, setRecent] = useState([])
  const seenRecent = useRef(new Set())

  const poll = useCallback(async () => {
    try {
      const activeData = await api.listActiveGenerations()
      setActive(activeData)

      const recentData = await api.listRecentGenerations()
      const newRecent = recentData.filter((g) => !seenRecent.current.has(g.id))
      newRecent.forEach((g) => seenRecent.current.add(g.id))
      if (newRecent.length > 0) {
        setRecent((prev) => [...prev, ...newRecent])
        setTimeout(() => {
          setRecent((prev) => prev.filter((g) => !newRecent.some((nr) => nr.id === g.id)))
        }, 5000)
      }
    } catch (e) {
      // backend may be temporarily unavailable
    }
  }, [])

  useEffect(() => {
    poll()
    const interval = setInterval(poll, 3000)
    return () => clearInterval(interval)
  }, [poll])

  const isGenerating = useCallback(
    (characterId) => {
      if (!characterId) return false
      return active.some((g) => g.character_id === characterId)
    },
    [active]
  )

  const getActiveForCharacter = useCallback(
    (characterId) => {
      if (!characterId) return null
      return active.find((g) => g.character_id === characterId) || null
    },
    [active]
  )

  return (
    <GenerationContext.Provider
      value={{
        active,
        recent,
        isGenerating,
        getActiveForCharacter,
      }}
    >
      {children}
    </GenerationContext.Provider>
  )
}

export function useGeneration() {
  const ctx = useContext(GenerationContext)
  if (!ctx) throw new Error('useGeneration deve ser usado dentro de GenerationProvider')
  return ctx
}
