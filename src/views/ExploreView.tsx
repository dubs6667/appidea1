import { useMemo, useState } from 'react'
import { NEIGHBORHOODS } from '../data/neighborhoods'
import type { Neighborhood } from '../data/types'
import NeighborhoodCard from '../components/NeighborhoodCard'
import { continentEmoji, normalizeSearch } from '../utils/format'

interface Props {
  onOpenDetail: (n: Neighborhood) => void
}

const CONTINENTS = Array.from(new Set(NEIGHBORHOODS.map((n) => n.continent))).sort()

export default function ExploreView({ onOpenDetail }: Props) {
  const [query, setQuery] = useState('')
  const [continent, setContinent] = useState<string>('All')

  const results = useMemo(() => {
    const q = normalizeSearch(query.trim())
    return NEIGHBORHOODS.filter((n) => {
      if (continent !== 'All' && n.continent !== continent) return false
      if (!q) return true
      return (
        normalizeSearch(n.name).includes(q) ||
        normalizeSearch(n.city).includes(q) ||
        normalizeSearch(n.country).includes(q) ||
        n.tags.some((t) => normalizeSearch(t).includes(q))
      )
    })
  }, [query, continent])

  return (
    <div className="explore">
      <div className="explore__intro">
        <h1>Explore the atlas</h1>
        <p>{NEIGHBORHOODS.length} neighborhoods across {new Set(NEIGHBORHOODS.map((n) => n.city)).size} cities.</p>
      </div>
      <div className="explore__controls">
        <input
          type="text"
          placeholder="Search by name, city, country, or vibe (e.g. 'bohemian')…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="explore__continents">
          <button
            className={continent === 'All' ? 'chip-btn chip-btn--active' : 'chip-btn'}
            onClick={() => setContinent('All')}
            type="button"
          >
            All
          </button>
          {CONTINENTS.map((c) => (
            <button
              key={c}
              className={continent === c ? 'chip-btn chip-btn--active' : 'chip-btn'}
              onClick={() => setContinent(c)}
              type="button"
            >
              {continentEmoji(c)} {c}
            </button>
          ))}
        </div>
      </div>
      <p className="explore__count">{results.length} results</p>
      <div className="card-grid">
        {results.map((n) => (
          <NeighborhoodCard key={n.id} neighborhood={n} onClick={() => onOpenDetail(n)} />
        ))}
      </div>
      {results.length === 0 && <p className="finder__empty">No neighborhoods match that search.</p>}
    </div>
  )
}
