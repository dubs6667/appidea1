import { useMemo, useState } from 'react'
import { NEIGHBORHOODS, CITIES } from '../data/neighborhoods'
import type { Neighborhood } from '../data/types'
import { findMatches, narrativeFor } from '../lib/similarity'
import NeighborhoodPicker from '../components/NeighborhoodPicker'
import NeighborhoodCard from '../components/NeighborhoodCard'
import RadarChart from '../components/RadarChart'
import ScoreBars from '../components/ScoreBars'

interface Props {
  onOpenDetail: (n: Neighborhood) => void
}

export default function FinderView({ onOpenDetail }: Props) {
  const [source, setSource] = useState<Neighborhood | null>(
    NEIGHBORHOODS.find((n) => n.id === 'nyc-harlem') ?? null,
  )
  const [targetCity, setTargetCity] = useState<string>('London')

  const cityOptions = useMemo(
    () => CITIES.filter((c) => c !== source?.city),
    [source],
  )

  const matches = useMemo(() => {
    if (!source) return []
    if (targetCity === '__anywhere__') {
      return findMatches(source, NEIGHBORHOODS, { excludeSameCity: true, limit: 8 })
    }
    return findMatches(source, NEIGHBORHOODS, { city: targetCity, limit: 10 })
  }, [source, targetCity])

  const top = matches[0]

  return (
    <div className="finder">
      <div className="finder__intro">
        <h1>
          Find the <span className="finder__blank">"{source?.name ?? '…'}"</span> of{' '}
          <span className="finder__blank">{targetCity === '__anywhere__' ? 'anywhere' : targetCity}</span>
        </h1>
        <p>Pick a neighborhood you know, pick a city you're visiting — we'll find its closest counterpart.</p>
      </div>

      <div className="finder__controls">
        <div className="finder__control">
          <label>A neighborhood you know</label>
          <NeighborhoodPicker neighborhoods={NEIGHBORHOODS} value={source} onChange={setSource} />
        </div>
        <div className="finder__control">
          <label>Find its twin in…</label>
          <select value={targetCity} onChange={(e) => setTargetCity(e.target.value)}>
            <option value="__anywhere__">Anywhere in the world</option>
            {cityOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {source && top && (
        <div className="finder__hero">
          <div className="finder__hero-chart">
            <RadarChart
              series={[
                { neighborhood: source, color: '#7c6cf6' },
                { neighborhood: top.neighborhood, color: '#2dd4bf' },
              ]}
            />
            <div className="finder__legend">
              <span>
                <i style={{ background: '#7c6cf6' }} /> {source.name}
              </span>
              <span>
                <i style={{ background: '#2dd4bf' }} /> {top.neighborhood.name}
              </span>
            </div>
          </div>
          <div className="finder__hero-copy">
            <div className="finder__match-badge">{top.explanation.score}% match</div>
            <h2>
              {top.neighborhood.name}, {top.neighborhood.city}
            </h2>
            <p className="finder__narrative">{narrativeFor(source, top.neighborhood, top.explanation)}</p>
            <p className="finder__desc">{top.neighborhood.description}</p>
            <button className="btn" onClick={() => onOpenDetail(top.neighborhood)} type="button">
              See full profile & more twins
            </button>
          </div>
        </div>
      )}

      {source && top && (
        <details className="finder__scorebars">
          <summary>Compare every factor side-by-side</summary>
          <ScoreBars a={source} b={top.neighborhood} colorA="#7c6cf6" colorB="#2dd4bf" />
        </details>
      )}

      {matches.length > 1 && (
        <>
          <h3 className="finder__more-heading">Other close matches</h3>
          <div className="card-grid">
            {matches.slice(1).map((m) => (
              <NeighborhoodCard
                key={m.neighborhood.id}
                neighborhood={m.neighborhood}
                matchScore={m.explanation.score}
                onClick={() => onOpenDetail(m.neighborhood)}
                compact
              />
            ))}
          </div>
        </>
      )}

      {source && matches.length === 0 && (
        <p className="finder__empty">No neighborhoods catalogued yet for that city — try "Anywhere" instead.</p>
      )}
    </div>
  )
}
