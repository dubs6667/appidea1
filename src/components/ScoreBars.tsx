import type { Neighborhood } from '../data/types'
import { SCORE_LABELS } from '../data/types'

interface Props {
  a: Neighborhood
  b?: Neighborhood
  colorA: string
  colorB?: string
}

export default function ScoreBars({ a, b, colorA, colorB }: Props) {
  const keys = Object.keys(SCORE_LABELS) as (keyof Neighborhood['scores'])[]
  return (
    <div className="score-bars">
      {keys.map((key) => (
        <div className="score-bars__row" key={key}>
          <span className="score-bars__label">{SCORE_LABELS[key]}</span>
          <div className="score-bars__track">
            <div
              className="score-bars__fill"
              style={{ width: `${a.scores[key] * 10}%`, background: colorA }}
              title={`${a.name}: ${a.scores[key]}/10`}
            />
            {b && (
              <div
                className="score-bars__fill score-bars__fill--b"
                style={{ width: `${b.scores[key] * 10}%`, background: colorB }}
                title={`${b.name}: ${b.scores[key]}/10`}
              />
            )}
          </div>
          <span className="score-bars__values">
            {a.scores[key]}
            {b ? ` / ${b.scores[key]}` : ''}
          </span>
        </div>
      ))}
    </div>
  )
}
