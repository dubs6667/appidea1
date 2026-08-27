export interface Neighborhood {
  id: string
  name: string
  city: string
  country: string
  continent: 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania' | 'Middle East'
  /** 0-10 scale scores used for similarity matching */
  scores: {
    density: number // population/building density
    affluence: number // relative wealth / cost of living / social class
    diversity: number // ethnic & cultural mix
    walkability: number
    greenery: number // parks, nature, tree cover
    commercialMix: number // 0 = purely residential, 10 = dense commercial/business
    nightlife: number
    foodScene: number
    artsCulture: number
    historicCharacter: number
    trendiness: number // gentrification / "up-and-coming" energy
    safety: number
    touristy: number
  }
  priceLevel: 1 | 2 | 3 | 4 | 5
  tags: string[]
  knownFor: string[]
  description: string
}

export const SCORE_LABELS: Record<keyof Neighborhood['scores'], string> = {
  density: 'Density',
  affluence: 'Affluence',
  diversity: 'Diversity',
  walkability: 'Walkability',
  greenery: 'Greenery',
  commercialMix: 'Commercial vs. Residential',
  nightlife: 'Nightlife',
  foodScene: 'Food Scene',
  artsCulture: 'Arts & Culture',
  historicCharacter: 'Historic Character',
  trendiness: 'Trendiness',
  safety: 'Safety',
  touristy: 'Touristy',
}

export const RADAR_DIMENSIONS: (keyof Neighborhood['scores'])[] = [
  'affluence',
  'diversity',
  'nightlife',
  'foodScene',
  'artsCulture',
  'walkability',
  'trendiness',
  'historicCharacter',
]
