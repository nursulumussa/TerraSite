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

The map uses simplified real Kazakhstan ADM1 boundaries for 17 regions and 3 cities (2024), sourced from [new_qazaqstan_GeoJSON](https://github.com/galymorg/new_qazaqstan_GeoJSON). The bundled map works locally; OpenStreetMap mode needs an internet connection. District labels, scores and example criteria remain synthetic demo data, not scientific results. Validation and ranking recalculation need the research team's GIS model. CSV export contains synthetic scores only.

Navigation, infrastructure selection, district selection, map zoom and display layers, ranking search/filtering, comparison, overlap screening and weight normalization work locally. The project has no backend or validated suitability datasets yet. See `frontend/MAP-DATA-LICENSE.txt` for geographic data attribution.

## Team integration

- `frontend/`: user interface and reusable UI components, demo data in `src/data.ts`.
- Backend team: agree on API schemas for district scores, available datasets, validation and scenarios.
- GIS team: provide actual GeoJSON, criterion values, constraints and score results.
- Replace demo district data with validated GIS results and district-level boundaries when available.

Design: https://www.figma.com/design/CBx6758y7UfMdJQi6WR2hM/project
