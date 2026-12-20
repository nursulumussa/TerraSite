# TerraSite Design System

## Foundations

| Token | Value | Use |
|---|---|---|
| Primary | #14785F | Main action, active filter, indicator |
| Sidebar | #102F31 | Global navigation |
| Text | #172B2B | Headings and body |
| Muted | #657674 | Supporting information |
| Canvas | #F2F5F4 | Application background |
| Surface | #FFFFFF | Cards and controls |
| Stroke | #E0E7E4 | Card and control borders |
| Focus | #77C5A7 | Keyboard focus ring |

Font: Inter, fallback Segoe UI / Arial. H1 28 px (23 px on narrow screens); H2 19 px; H3 17 px; body 14 px; labels 12 px. Layout spacing 8, 12, 16, 20, 24, 32 px. Control radius 7 px; card radius 12 px. Use text labels in addition to color. Touch controls aim for 44 px.

## Responsive design

- Desktop 1440: sidebar, multi-column analytical cards.
- Tablet 768: collapsible sidebar, stacked analytical panels, 2 metric columns.
- Mobile 390: single-column panels, 2 metric columns; tables scroll horizontally within their own container. Map region picker remains visible; geographic labels are hidden on narrow screens to prevent crowding.

## User journeys

1. Dashboard -> Solar PV / Onshore wind / Greenhouses -> Map Explorer -> Select an ADM1 region -> inspect geographic reference.
2. Dashboard -> District Rankings -> filter infrastructure / example region -> export demo CSV.
3. Region Comparison -> choose example districts -> compare demo profiles.
4. Co-location Analysis -> choose infrastructure -> review demonstration overlap.
5. Sensitivity Analysis -> adjust criterion weights -> preview normalized weights -> reset.

The current working React implementation is the interactive prototype. The Figma design illustrates the interface; numerical results are demo data until the GIS and backend team provides validated results.
