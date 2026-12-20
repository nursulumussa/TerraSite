# Frontend QA and integration handoff

## Build
Run `cd frontend` and `npm run build`. TypeScript and Vite must pass.

## Manual QA checklist (run at 1440, 768 and 390 CSS pixels)
- Navigate all 8 routes, including browser Back and refresh.
- Open/close mobile menu (including Escape); verify current page indicator.
- Select map region using map and dropdown; zoom in/out and reset.
- Switch to OpenStreetMap (internet required); attribution remains visible.
- Change infrastructure; search/filter ranking; test no results.
- Export CSV and verify the Synthetic demo field.
- Select comparison examples, overlap type, sensitivity sliders and reset.
- Confirm no document-wide horizontal scrolling; table remains independently scrollable.
- Keyboard navigation: focus ring, Enter/Space on region shapes.
- Validate no demo value is represented as scientific output.

## Proposed integration contract (not yet implemented)
Backend/GIS team to confirm endpoints, schema, authentication and dataset version.
- GET /api/v1/regions — ADM1 id, name and geometry or GeoJSON reference.
- GET /api/v1/districts?infrastructure=solar — official district id, parent region, name, suitability score, data version.
- GET /api/v1/districts/{id}/criteria — criterion id, observed value, unit, normalized value, provenance.
- GET /api/v1/validation — metrics, sample size, method and date.
- POST /api/v1/scenarios — normalized weights and scenario results.

UI states: loading, empty, unavailable, error/retry and results. Never substitute demo values for failed real requests. Keep geographic ADM1 and district-level analytical records separate.
