import type { FavoritePlace } from '../../../entities/place/model/favorite'

const STORAGE_KEY = 'weather-app:favorites'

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
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isFavoritePlace)
  } catch {
    return []
  }
}

export function setFavorites(favorites: FavoritePlace[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
}
