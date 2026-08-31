import type { Neighborhood } from '../data/types'
import { NEIGHBORHOODS } from '../data/neighborhoods'
import NeighborhoodPicker from '../components/NeighborhoodPicker'
import RadarChart from '../components/RadarChart'
import ScoreBars from '../components/ScoreBars'
import TagChip from '../components/TagChip'
import { explainMatch, narrativeFor } from '../lib/similarity'
import { priceLabel } from '../utils/format'

interface Props {
  a: Neighborhood | null
  b: Neighborhood | null
  onChangeA: (n: Neighborhood) => void
  onChangeB: (n: Neighborhood) => void
}

const COLOR_A = '#7c6cf6'
const COLOR_B = '#2dd4bf'

export default function CompareView({ a, b, onChangeA, onChangeB }: Props) {
  const explanation = a && b ? explainMatch(a, b) : null

  return (
    <div className="compare">
      <div className="compare__intro">
        <h1>Side-by-side comparison</h1>
        <p>Pick any two neighborhoods on Earth and see exactly where they overlap — and where they don't.</p>
      </div>

      <div className="compare__pickers">
        <div className="compare__picker">
          <span className="compare__swatch" style={{ background: COLOR_A }} />
          <NeighborhoodPicker neighborhoods={NEIGHBORHOODS} value={a} onChange={onChangeA} placeholder="Neighborhood A" />
        </div>
        <div className="compare__vs">vs</div>
        <div className="compare__picker">
          <span className="compare__swatch" style={{ background: COLOR_B }} />
          <NeighborhoodPicker neighborhoods={NEIGHBORHOODS} value={b} onChange={onChangeB} placeholder="Neighborhood B" />
        </div>
      </div>

      {a && b && explanation && (
        <>
          <div className="compare__result">
            <div className="finder__match-badge">{explanation.score}% match</div>
            <p className="finder__narrative">{narrativeFor(a, b, explanation)}</p>
          </div>

          <div className="compare__cards">
            {[a, b].map((n, i) => (
              <div className="compare__card" key={n.id}>
                <h3>
                  {n.name} <span>· {n.city}, {n.country}</span>
                </h3>
                <p className="nh-card__price">{priceLabel(n.priceLevel)}</p>
                <p>{n.description}</p>
                <div className="compare__card-tags">
                  {n.tags.map((t) => (
                    <TagChip key={t} tag={t} highlighted={explanation.sharedTags.includes(t)} />
                  ))}
                </div>
                <span className="compare__card-index" style={{ background: i === 0 ? COLOR_A : COLOR_B }} />
              </div>
            ))}
          </div>

          <div className="compare__chart">
            <RadarChart series={[{ neighborhood: a, color: COLOR_A }, { neighborhood: b, color: COLOR_B }]} size={320} />
          </div>

          <h3 className="finder__more-heading">Every factor</h3>
          <ScoreBars a={a} b={b} colorA={COLOR_A} colorB={COLOR_B} />
        </>
      )}

      {(!a || !b) && <p className="finder__empty">Choose two neighborhoods above to compare them.</p>}
    </div>
  )
}
