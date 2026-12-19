# TerraSite

GIS–MCDM research platform for renewable energy and greenhouse siting in Kazakhstan.

## Frontend

React + TypeScript + Vite, responsive layout, eight screens based on the Figma prototype.

```sh
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). Production build: `npm run build`.

## Scope and data

All district labels, scores, map geometry, example criteria and markers are synthetic demo data. They do not represent actual administrative boundaries or scientific results. Validation and ranking recalculation need the research team's GIS model. CSV export contains synthetic scores only.

Navigation, infrastructure selection, district selection, map zoom and display layers, ranking search/filtering, comparison, overlap screening and weight normalization work locally. The project uses no backend or real GIS datasets yet.

## Team integration

- `frontend/`: user interface and reusable UI components, demo data in `src/data.ts`.
- Backend team: agree on API schemas for district scores, available datasets, validation and scenarios.
- GIS team: provide actual GeoJSON, criterion values, constraints and score results.
- Replace demo data and schematic map only after verified results are available.

Design: https://www.figma.com/design/CBx6758y7UfMdJQi6WR2hM/project
