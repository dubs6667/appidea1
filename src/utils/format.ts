import type { Neighborhood } from '../data/types'

export function priceLabel(level: number): string {
  return '$'.repeat(level) + '·'.repeat(5 - level)
}

const CONTINENT_EMOJI: Record<string, string> = {
  Africa: '🌍',
  Asia: '🌏',
  Europe: '🌍',
  'North America': '🌎',
  'South America': '🌎',
  Oceania: '🌏',
  'Middle East': '🌍',
}

export function continentEmoji(continent: string): string {
  return CONTINENT_EMOJI[continent] ?? '🌐'
}

// Deterministic pastel-ish hue from a string, used for tag chip colors.
export function stringHue(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) % 360
}

export function neighborhoodLabel(n: Neighborhood): string {
  return `${n.name}, ${n.city}`
}
