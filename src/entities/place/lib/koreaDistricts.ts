import rawDistricts from '@/entities/place/lib/korea_districts.json'

export type DistrictIndexItem = {
  displayName: string
  tokens: string
  depth: number
  code?: string
  lat?: number
  lon?: number
}

export type DistrictSearchResult = DistrictIndexItem & {
  score: number
}

let cachedIndex: DistrictIndexItem[] | null = null

export function normalizeQuery(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
}

function buildIndex() {
  return rawDistricts.map((entry) => {
    const parts = entry.split('-').filter(Boolean)
    const displayName = parts.join(' ')

    return {
      displayName,
      tokens: normalizeQuery(displayName),
      depth: parts.length,
    }
  })
}

export function getDistrictIndex() {
  if (!cachedIndex) {
    cachedIndex = buildIndex()
  }
  return cachedIndex
}

export function preloadDistrictIndex() {
  getDistrictIndex()
}

export function searchDistricts(query: string, limit = 20) {
  const normalized = normalizeQuery(query)
  if (!normalized) return []

  const results: DistrictSearchResult[] = []
  const depthWeight = (depth: number) => {
    if (depth === 1) return 3
    if (depth === 2) return 2
    return 1
  }

  for (const item of getDistrictIndex()) {
    const position = item.tokens.indexOf(normalized)
    if (position === -1) continue

    let score = depthWeight(item.depth) * 1000 - position
    if (item.tokens === normalized) score += 2000
    score -= item.tokens.length

    results.push({ ...item, score })
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return a.displayName.localeCompare(b.displayName, 'ko')
  })

  return results.slice(0, limit)
}
