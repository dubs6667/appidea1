import { RADAR_DIMENSIONS, SCORE_LABELS, type Neighborhood } from '../data/types'

interface Series {
  neighborhood: Neighborhood
  color: string
}

interface Props {
  series: Series[]
  size?: number
}

const SHORT_LABEL: Partial<Record<string, string>> = {
  'Commercial vs. Residential': 'Commercial',
  'Historic Character': 'Historic',
}

export default function RadarChart({ series, size = 280 }: Props) {
  const center = size / 2
  const maxR = size / 2 - 44
  const n = RADAR_DIMENSIONS.length
  const angleFor = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2

  const pointFor = (i: number, value: number) => {
    const r = (value / 10) * maxR
    const angle = angleFor(i)
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)] as const
  }

  const rings = [0.25, 0.5, 0.75, 1]

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="radar-chart">
      {rings.map((f) => {
        const pts = RADAR_DIMENSIONS.map((_, i) => pointFor(i, f * 10).join(',')).join(' ')
        return <polygon key={f} points={pts} className="radar-ring" />
      })}
      {RADAR_DIMENSIONS.map((_, i) => {
        const [x, y] = pointFor(i, 10)
        return <line key={i} x1={center} y1={center} x2={x} y2={y} className="radar-axis" />
      })}
      {RADAR_DIMENSIONS.map((dim, i) => {
        const [x, y] = pointFor(i, 11.6)
        const label = SHORT_LABEL[SCORE_LABELS[dim]] ?? SCORE_LABELS[dim]
        return (
          <text key={dim} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="radar-label">
            {label}
          </text>
        )
      })}
      {series.map(({ neighborhood, color }) => {
        const pts = RADAR_DIMENSIONS.map((dim, i) => pointFor(i, neighborhood.scores[dim]).join(',')).join(' ')
        return (
          <polygon
            key={neighborhood.id}
            points={pts}
            fill={color}
            fillOpacity={0.22}
            stroke={color}
            strokeWidth={2}
            className="radar-series"
          />
        )
      })}
    </svg>
  )
}
