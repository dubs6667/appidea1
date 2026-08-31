# CityTwin

Find your neighborhood's global counterpart. CityTwin compares neighborhoods across major world cities — demographics/social class, geography, commercial vs. residential character, food & nightlife, arts & culture, and more — so you can quickly get a feel for an unfamiliar city before you visit.

**"Find a Match"** — pick a neighborhood you already know (e.g. Harlem) and a city you're visiting (e.g. London), and CityTwin ranks the closest counterpart there (e.g. Brixton), explaining exactly why: shared identity tags and the specific factors where they score nearly identically.

**"Explore"** — browse and filter the full atlas of 100+ neighborhoods across 34 cities and six continents.

**"Compare"** — put any two neighborhoods head-to-head with a radar chart and a full factor-by-factor breakdown.

## How matching works

Each neighborhood is scored 0–10 across 13 factors (affluence, diversity, walkability, greenery, commercial vs. residential mix, nightlife, food scene, arts & culture, historic character, trendiness, safety, density, touristy) plus a set of descriptive identity tags (e.g. "historic Black cultural hub", "immigrant enclave", "old money", "hipster"). Similarity combines a weighted distance across the numeric factors with overlap in shared tags, then surfaces the specific dimensions and tags driving the match — see `src/lib/similarity.ts`.

Scores are editorial estimates meant to give a directional, exploratory feel for a place, not precise statistics.

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
```

Built with React, TypeScript, and Vite — no backend required.
