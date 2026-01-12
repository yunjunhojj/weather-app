import type { FavoritePlace } from '@/entities/place/model/favorite'

const STORAGE_KEY = 'weather-app:favorites'
const CHANGE_EVENT = 'weather-app:favorites:change'
let cachedRaw: string | null = null
let cachedFavorites: FavoritePlace[] = []

function isFavoritePlace(value: unknown): value is FavoritePlace {
  if (!value || typeof value !== 'object') return false
  const candidate = value as FavoritePlace

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.lat === 'number' &&
    Number.isFinite(candidate.lat) &&
    typeof candidate.lon === 'number' &&
    Number.isFinite(candidate.lon) &&
    typeof candidate.createdAt === 'number' &&
    Number.isFinite(candidate.createdAt) &&
    (candidate.alias === undefined || typeof candidate.alias === 'string')
  )
}

export function getFavorites(): FavoritePlace[] {
  if (typeof window === 'undefined') return []

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) return cachedFavorites
    if (!raw) {
      cachedRaw = null
      cachedFavorites = []
      return cachedFavorites
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      cachedRaw = raw
      cachedFavorites = []
      return cachedFavorites
    }
    cachedRaw = raw
    cachedFavorites = parsed.filter(isFavoritePlace)
    return cachedFavorites
  } catch {
    cachedRaw = null
    cachedFavorites = []
    return cachedFavorites
  }
}

export function setFavorites(favorites: FavoritePlace[]) {
  if (typeof window === 'undefined') return
  const raw = JSON.stringify(favorites)
  cachedRaw = raw
  cachedFavorites = favorites
  localStorage.setItem(STORAGE_KEY, raw)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function subscribeFavorites(callback: () => void) {
  const handleChange = () => callback()
  window.addEventListener(CHANGE_EVENT, handleChange)
  window.addEventListener('storage', handleChange)

  return () => {
    window.removeEventListener(CHANGE_EVENT, handleChange)
    window.removeEventListener('storage', handleChange)
  }
}
