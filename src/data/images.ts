import type { CategoryId } from './types'

const counts: Record<string, number> = {
  plumbing: 7, electrical: 5, carpentry: 6, painting: 7, tiling: 8, welding: 8, roofing: 9,
  solar: 8, garden: 5, building: 11, aircon: 6, cleaning: 8, paving: 3,
}

const list = (name: string) => Array.from({ length: counts[name] }, (_, i) => `/images/work/${name}-${i + 1}.webp`)

const pools: Record<CategoryId, string[]> = {
  plumbing: list('plumbing'),
  electrical: list('electrical'),
  handyman: [...list('building').slice(0, 4), ...list('carpentry').slice(3), ...list('plumbing').slice(4)],
  carpentry: list('carpentry'),
  painting: list('painting'),
  tiling: list('tiling'),
  welding: list('welding'),
  roofing: list('roofing'),
  solar: list('solar'),
  aircon: list('aircon'),
  appliances: [...list('aircon'), ...list('electrical').slice(2)],
  building: list('building'),
  garden: list('garden'),
  cleaning: list('cleaning'),
  paving: [...list('paving'), ...list('tiling').slice(6)],
}

/** Rotating pick from a category's image pool so neighbouring pros don't repeat photos. */
export function img(cat: CategoryId, n: number): string {
  const p = pools[cat]
  return p[((n % p.length) + p.length) % p.length]
}

export function pool(cat: CategoryId): string[] {
  return pools[cat]
}

export const scenes = {
  baobab: '/images/scenes/people-1.webp',
  sunset: '/images/scenes/people-2.webp',
  river: '/images/scenes/people-3.webp',
}

// Sharpest photos (>= 900px wide) per trade, used for large cover banners.
const hiRes: Record<string, number[]> = {
  aircon: [1, 2, 4, 5, 6], building: [1, 3, 5, 6, 7, 8, 10, 11], carpentry: [1, 3, 4, 5, 6], cleaning: [4, 6, 8],
  electrical: [1, 2, 4], garden: [1, 2, 3, 4, 5], painting: [1, 4], paving: [2, 3], plumbing: [1, 2, 5],
  roofing: [1, 3, 6, 9], solar: [1, 2, 3, 4, 5, 6, 7, 8], tiling: [2, 7, 8], welding: [2, 3, 4, 5, 6, 8],
}
const coverSource: Partial<Record<CategoryId, string>> = { handyman: 'building', appliances: 'aircon' }

export function cover(cat: CategoryId, n: number): string {
  const name = coverSource[cat] ?? cat
  const l = hiRes[name]
  return `/images/work/${name}-${l[n % l.length]}.webp`
}
