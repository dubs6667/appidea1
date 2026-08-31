import { useState } from 'react'
import type { Neighborhood } from './data/types'
import { NEIGHBORHOODS, CITIES } from './data/neighborhoods'
import FinderView from './views/FinderView'
import ExploreView from './views/ExploreView'
import CompareView from './views/CompareView'
import DetailModal from './components/DetailModal'
import './App.css'

type Tab = 'finder' | 'explore' | 'compare'

function App() {
  const [tab, setTab] = useState<Tab>('finder')
  const [detail, setDetail] = useState<Neighborhood | null>(null)
  const [compareA, setCompareA] = useState<Neighborhood | null>(
    NEIGHBORHOODS.find((n) => n.id === 'nyc-harlem') ?? null,
  )
  const [compareB, setCompareB] = useState<Neighborhood | null>(
    NEIGHBORHOODS.find((n) => n.id === 'ldn-brixton') ?? null,
  )

  const openCompare = (n: Neighborhood) => {
    setCompareA(detail ?? compareA)
    setCompareB(n)
    setDetail(null)
    setTab('compare')
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo">🌍</span>
          <div>
            <h1>CityTwin</h1>
            <p>Find your neighborhood's global counterpart</p>
          </div>
        </div>
        <nav className="app-header__nav">
          <button className={tab === 'finder' ? 'active' : ''} onClick={() => setTab('finder')} type="button">
            Find a Match
          </button>
          <button className={tab === 'explore' ? 'active' : ''} onClick={() => setTab('explore')} type="button">
            Explore
          </button>
          <button className={tab === 'compare' ? 'active' : ''} onClick={() => setTab('compare')} type="button">
            Compare
          </button>
        </nav>
      </header>

      <main className="app-main">
        {tab === 'finder' && <FinderView onOpenDetail={setDetail} />}
        {tab === 'explore' && <ExploreView onOpenDetail={setDetail} />}
        {tab === 'compare' && (
          <CompareView a={compareA} b={compareB} onChangeA={setCompareA} onChangeB={setCompareB} />
        )}
      </main>

      {detail && (
        <DetailModal
          neighborhood={detail}
          onClose={() => setDetail(null)}
          onSelect={setDetail}
          onCompare={openCompare}
        />
      )}

      <footer className="app-footer">
        <p>
          Covering {NEIGHBORHOODS.length} neighborhoods across {CITIES.length} cities worldwide. Scores are
          editorial estimates meant to give a directional feel for a place — not precise statistics — so use them
          as a starting point for your own exploration, not a substitute for local research.
        </p>
      </footer>
    </div>
  )
}

export default App
