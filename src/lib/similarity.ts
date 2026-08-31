import type { Neighborhood } from '../data/types'
import { SCORE_LABELS } from '../data/types'

type ScoreKey = keyof Neighborhood['scores']

// Dimensions that define a neighborhood's "identity" get more weight than
// dimensions that are more incidental (e.g. touristy, density).
const WEIGHTS: Record<ScoreKey, number> = {
  affluence: 1.3,
  diversity: 1.15,
  foodScene: 1.15,
  nightlife: 1.1,
  artsCulture: 1.15,
  historicCharacter: 1.05,
  trendiness: 1.1,
  commercialMix: 0.9,
  walkability: 0.8,
  greenery: 0.7,
  density: 0.7,
  safety: 0.6,
  touristy: 0.5,
}

const DIM_KEYS = Object.keys(WEIGHTS) as ScoreKey[]
const WEIGHT_SUM = DIM_KEYS.reduce((s, k) => s + WEIGHTS[k], 0)

export interface DimensionDelta {
  key: ScoreKey
  label: string
  a: number
  b: number
  diff: number
}

export interface MatchExplanation {
  score: number // 0-100 overall similarity
  numericScore: number
  tagScore: number
  sharedTags: string[]
  closest: DimensionDelta[] // most similar dimensions
  furthest: DimensionDelta[] // most different dimensions
}

function numericSimilarity(a: Neighborhood, b: Neighborhood): number {
  let weightedSq = 0
  for (const key of DIM_KEYS) {
    const diff = a.scores[key] - b.scores[key]
    weightedSq += WEIGHTS[key] * diff * diff
  }
  // Max possible per-dimension diff is 10, so max weighted distance is
  // sqrt(WEIGHT_SUM * 100). Normalize to a 0-100 similarity score.
  const distance = Math.sqrt(weightedSq / WEIGHT_SUM)
  const similarity = 100 - (distance / 10) * 100
  return Math.max(0, similarity)
}

function tagSimilarity(a: Neighborhood, b: Neighborhood): { score: number; shared: string[] } {
  const setA = new Set(a.tags)
  const setB = new Set(b.tags)
  const shared = [...setA].filter((t) => setB.has(t))
  const union = new Set([...setA, ...setB])
  const score = union.size === 0 ? 0 : (shared.length / union.size) * 100
  return { score, shared }
}

export function explainMatch(a: Neighborhood, b: Neighborhood): MatchExplanation {
  const numeric = numericSimilarity(a, b)
  const { score: tagScore, shared } = tagSimilarity(a, b)
  const combined = numeric * 0.72 + tagScore * 0.28

  const deltas: DimensionDelta[] = DIM_KEYS.map((key) => ({
    key,
    label: SCORE_LABELS[key],
    a: a.scores[key],
    b: b.scores[key],
    diff: Math.abs(a.scores[key] - b.scores[key]),
  }))
  const sorted = [...deltas].sort((x, y) => x.diff - y.diff)

  return {
    score: Math.round(combined),
    numericScore: Math.round(numeric),
    tagScore: Math.round(tagScore),
    sharedTags: shared,
    closest: sorted.slice(0, 4),
    furthest: [...sorted].reverse().slice(0, 3).filter((d) => d.diff >= 3),
  }
}

export interface RankedMatch {
  neighborhood: Neighborhood
  explanation: MatchExplanation
}

/** Find the best matches for `target` within `pool`, optionally excluding its own city. */
export function findMatches(
  target: Neighborhood,
  pool: Neighborhood[],
  opts: { excludeSameCity?: boolean; city?: string; limit?: number } = {},
): RankedMatch[] {
  const { excludeSameCity = true, city, limit = 5 } = opts
  const candidates = pool.filter((n) => {
    if (n.id === target.id) return false
    if (city) return n.city === city
    if (excludeSameCity) return n.city !== target.city
    return true
  })
  return candidates
    .map((n) => ({ neighborhood: n, explanation: explainMatch(target, n) }))
    .sort((x, y) => y.explanation.score - x.explanation.score)
    .slice(0, limit)
}

/** Build a short human-readable narrative for why two neighborhoods are alike. */
export function narrativeFor(a: Neighborhood, b: Neighborhood, exp: MatchExplanation): string {
  const parts: string[] = []
  if (exp.sharedTags.length > 0) {
    parts.push(`Both are known as ${exp.sharedTags.slice(0, 3).map((t) => `"${t}"`).join(', ')} districts.`)
  }
  const topDims = exp.closest.filter((d) => d.diff <= 1.5).slice(0, 3)
  if (topDims.length > 0) {
    parts.push(
      `They score nearly identically on ${topDims.map((d) => d.label.toLowerCase()).join(', ')}.`,
    )
  }
  if (exp.furthest.length > 0) {
    const d = exp.furthest[0]
    const higher = d.a > d.b ? a.name : b.name
    parts.push(`The clearest difference: ${higher} skews notably higher on ${d.label.toLowerCase()}.`)
  }
  if (parts.length === 0) {
    parts.push(`${a.name} and ${b.name} share a broadly similar character across the board.`)
  }
  return parts.join(' ')
}
