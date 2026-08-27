import type { Neighborhood } from '../data/types'
import { continentEmoji, priceLabel } from '../utils/format'
import TagChip from './TagChip'

interface Props {
  neighborhood: Neighborhood
  onClick?: () => void
  matchScore?: number
  matchNote?: string
  compact?: boolean
}

export default function NeighborhoodCard({ neighborhood: n, onClick, matchScore, matchNote, compact }: Props) {
  return (
    <button className={`nh-card ${compact ? 'nh-card--compact' : ''}`} onClick={onClick} type="button">
      {matchScore !== undefined && (
        <div className="nh-card__score" style={{ ['--pct' as string]: `${matchScore}%` }}>
          <span>{matchScore}%</span>
        </div>
      )}
      <div className="nh-card__head">
        <span className="nh-card__continent">{continentEmoji(n.continent)}</span>
        <div>
          <h3>{n.name}</h3>
          <p className="nh-card__place">
            {n.city}, {n.country}
          </p>
        </div>
        <span className="nh-card__price" title="Relative price level">
          {priceLabel(n.priceLevel)}
        </span>
      </div>
      {!compact && <p className="nh-card__desc">{n.description}</p>}
      {matchNote && <p className="nh-card__match-note">{matchNote}</p>}
      <div className="nh-card__tags">
        {n.tags.slice(0, compact ? 2 : 4).map((t) => (
          <TagChip key={t} tag={t} />
        ))}
      </div>
    </button>
  )
}
