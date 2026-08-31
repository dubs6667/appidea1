import { useMemo, useState } from 'react'
import type { Neighborhood } from '../data/types'
import { neighborhoodLabel, normalizeSearch } from '../utils/format'

interface Props {
  neighborhoods: Neighborhood[]
  value: Neighborhood | null
  onChange: (n: Neighborhood) => void
  placeholder?: string
}

export default function NeighborhoodPicker({ neighborhoods, value, onChange, placeholder }: Props) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const results = useMemo(() => {
    if (!query.trim()) return neighborhoods.slice(0, 8)
    const q = normalizeSearch(query)
    return neighborhoods
      .filter(
        (n) =>
          normalizeSearch(n.name).includes(q) ||
          normalizeSearch(n.city).includes(q) ||
          normalizeSearch(n.country).includes(q) ||
          n.tags.some((t) => normalizeSearch(t).includes(q)),
      )
      .slice(0, 8)
  }, [query, neighborhoods])

  return (
    <div className="picker">
      <input
        className="picker__input"
        type="text"
        placeholder={placeholder ?? 'Search a neighborhood or city…'}
        value={open ? query : value ? neighborhoodLabel(value) : query}
        onFocus={() => {
          setOpen(true)
          setQuery('')
        }}
        onChange={(e) => setQuery(e.target.value)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
      />
      {open && (
        <div className="picker__menu">
          {results.length === 0 && <div className="picker__empty">No matches</div>}
          {results.map((n) => (
            <button
              key={n.id}
              type="button"
              className="picker__item"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onChange(n)
                setOpen(false)
                setQuery('')
              }}
            >
              <strong>{n.name}</strong>
              <span>
                {n.city}, {n.country}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
