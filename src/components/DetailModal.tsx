import { useMemo } from 'react'
import type { Neighborhood } from '../data/types'
import { NEIGHBORHOODS } from '../data/neighborhoods'
import { findMatches, narrativeFor } from '../lib/similarity'
import { continentEmoji, priceLabel } from '../utils/format'
import TagChip from './TagChip'
import RadarChart from './RadarChart'

interface Props {
  neighborhood: Neighborhood
  onClose: () => void
  onSelect: (n: Neighborhood) => void
  onCompare: (n: Neighborhood) => void
}

export default function DetailModal({ neighborhood: n, onClose, onSelect, onCompare }: Props) {
  const twins = useMemo(() => findMatches(n, NEIGHBORHOODS, { limit: 6 }), [n])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close" type="button">
          ✕
        </button>
        <div className="modal__header">
          <span className="modal__continent">{continentEmoji(n.continent)}</span>
          <div>
            <h2>{n.name}</h2>
            <p>
              {n.city}, {n.country} · {priceLabel(n.priceLevel)}
            </p>
          </div>
        </div>
        <p className="modal__desc">{n.description}</p>
        <div className="modal__tags">
          {n.tags.map((t) => (
            <TagChip key={t} tag={t} />
          ))}
        </div>
        <div className="modal__known">
          <h4>Known for</h4>
          <ul>
            {n.knownFor.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>

        <div className="modal__radar">
          <RadarChart series={[{ neighborhood: n, color: '#7c6cf6' }]} size={260} />
        </div>

        <h3 className="modal__twins-heading">🌐 Closest global twins</h3>
        <div className="twins-list">
          {twins.map(({ neighborhood: t, explanation }) => (
            <div className="twin-row" key={t.id}>
              <button className="twin-row__main" onClick={() => onSelect(t)} type="button">
                <div className="twin-row__score">{explanation.score}%</div>
                <div>
                  <strong>
                    {t.name}, {t.city}
                  </strong>
                  <p>{narrativeFor(n, t, explanation)}</p>
                </div>
              </button>
              <button className="twin-row__compare" onClick={() => onCompare(t)} type="button">
                Compare ↔
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
