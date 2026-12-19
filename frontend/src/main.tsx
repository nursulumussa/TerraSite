import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  districts,
  infrastructure,
  palette,
  scoreClass,
  scoreColor,
  sources,
  type Infrastructure,
  type District,
} from "./data";
import "./style.css";

const pages = [
  [
    "dashboard",
    "Dashboard",
    "▦",
    "Planning overview",
    "Explore suitability across Kazakhstan",
  ],
  [
    "map",
    "Map Explorer",
    "◇",
    "Map explorer",
    "Explore suitability, criteria and constraints",
  ],
  [
    "rankings",
    "District Rankings",
    "≡",
    "District rankings",
    "Rank districts by infrastructure suitability",
  ],
  [
    "comparison",
    "Region Comparison",
    "▥",
    "Region comparison",
    "Compare suitability profiles across selected regions",
  ],
  [
    "colocation",
    "Co-location Analysis",
    "⊞",
    "Co-location analysis",
    "Identify overlapping suitability for greenhouses and renewable energy",
  ],
  [
    "validation",
    "Validation",
    "✓",
    "Model validation",
    "Evaluate model outputs against documented operating facilities",
  ],
  [
    "sensitivity",
    "Sensitivity Analysis",
    "↗",
    "Sensitivity analysis",
    "Inspect ranking stability under uncertain criterion weights",
  ],
  [
    "methodology",
    "Methodology & Data",
    "ⓘ",
    "Methodology & data",
    "Transparent criteria, open datasets and reproducible workflow",
  ],
] as const;
type Page = (typeof pages)[number][0];
const getPage = (): Page =>
  pages.find((p) => p[0] === location.hash.slice(1))?.[0] ?? "dashboard";
const navigate = (p: Page) => {
  location.hash = p;
};
const sorted = (kind: Infrastructure) =>
  [...districts].sort((a, b) => b.scores[kind] - a.scores[kind]);
function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = rows
    .map((row) =>
      row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
function exportRanks(kind: Infrastructure, items = sorted(kind)) {
  downloadCsv("terrasite-demo-rankings.csv", [
    ["Dataset", "District", "Region", "Infrastructure", "Score", "Class"],
    ...items.map((d) => [
      "Synthetic demo",
      d.name,
      d.region,
      kind,
      d.scores[kind],
      scoreClass(d.scores[kind]),
    ]),
  ]);
}
function Panel({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={"panel " + className}>
      <div className="panel-heading">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}
function Tabs({
  items,
  value,
  onChange,
}: {
  items: readonly string[];
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <div className="tabs">
      {items.map((item) => (
        <button
          key={item}
          aria-pressed={value === item}
          className={value === item ? "active" : ""}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
function Bar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="bar">
      <span
        style={{
          width: `${Math.max(0, Math.min(100, value))}%`,
          background: color,
        }}
      />
    </div>
  );
}
function Metric({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail?: string;
}) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}
const polygons = [
  "40,125 106,79 161,95 184,148 133,184 54,171",
  "106,79 147,35 204,51 222,103 161,95",
  "161,95 222,103 246,155 184,148",
  "147,35 204,16 266,36 266,90 222,103 204,51",
  "266,36 330,21 371,58 349,115 266,90",
  "222,103 266,90 349,115 314,171 246,155",
  "184,148 246,155 258,221 193,243 133,184",
  "54,171 133,184 193,243 152,287 87,263 102,215",
  "193,243 258,221 314,259 279,302 218,279 152,287",
  "246,155 314,171 350,226 314,259 258,221",
  "371,58 432,41 483,78 466,141 413,143 349,115",
  "349,115 413,143 396,213 350,226 314,171",
  "350,226 396,213 443,255 401,302 343,278 314,259",
  "483,78 543,99 567,151 514,181 466,141",
  "413,143 466,141 514,181 493,243 443,255 396,213",
  "567,151 614,170 644,219 599,258 543,240 514,181",
  "493,243 543,240 599,258 554,291 499,275 443,255",
];
function MapView({
  kind,
  selected,
  onSelect,
  zoom = 1,
  boundaries = true,
  showSuitability = true,
  overlap = false,
  markers = false,
}: {
  kind: Infrastructure;
  selected?: number;
  onSelect?: (d: District) => void;
  zoom?: number;
  boundaries?: boolean;
  showSuitability?: boolean;
  overlap?: boolean;
  markers?: boolean;
}) {
  return (
    <div className="map-visual">
      <span className="map-tag">
        Illustrative map · not geographic boundaries
      </span>
      <svg
        viewBox="0 0 680 330"
        aria-label="Schematic demo district map"
        role="img"
      >
        <g transform={`translate(340 165) scale(${zoom}) translate(-340 -165)`}>
          {polygons.map((pts, i) => {
            const d = districts[i];
            const score = d.scores[kind];
            return (
              <polygon
                key={i}
                points={pts}
                fill={
                  showSuitability
                    ? scoreColor(
                        overlap ? Math.min(score, d.scores.Greenhouses) : score,
                      )
                    : "#cfddda"
                }
                stroke={
                  selected === d.id
                    ? "#102f31"
                    : boundaries
                      ? "#f8fbfa"
                      : "none"
                }
                strokeWidth={selected === d.id ? 4 : 1.5}
                tabIndex={onSelect ? 0 : undefined}
                role={onSelect ? "button" : undefined}
                aria-label={`${d.name}: ${score}`}
                className={onSelect ? "map-region" : ""}
                onClick={() => onSelect?.(d)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onSelect?.(d);
                }}
              >
                <title>
                  {d.name} · {score}/100 (demo)
                </title>
              </polygon>
            );
          })}
          {markers &&
            [
              [161, 130],
              [310, 200],
              [478, 153],
              [398, 263],
            ].map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="7"
                fill="#123339"
                stroke="white"
                strokeWidth="3"
              />
            ))}
        </g>
      </svg>
    </div>
  );
}
function Legend() {
  return (
    <div className="legend">
      {["Very low", "Low", "Moderate", "High", "Very high"].map((s, i) => (
        <span key={s}>
          <i style={{ background: palette[i] }} />
          {s}
        </span>
      ))}
    </div>
  );
}
function App() {
  const [page, setPage] = useState<Page>(getPage);
  const [kind, setKind] = useState<Infrastructure>("Solar PV");
  const [selected, setSelected] = useState<District>(districts[0]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All regions");
  const [limit, setLimit] = useState("10");
  const [zoom, setZoom] = useState(1);
  const [boundaries, setBoundaries] = useState(true);
  const [suitability, setSuitability] = useState(true);
  const [compare, setCompare] = useState([0, 1, 2]);
  const [weights, setWeights] = useState([30, 20, 18, 12, 20]);
  const [scenario, setScenario] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [overlapKind, setOverlapKind] = useState<Infrastructure>("Solar PV");
  useEffect(() => {
    const handler = () => {
      setPage(getPage());
      setMobile(false);
      setSearch("");
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  const info = pages.find((p) => p[0] === page)!;
  const changeKind = (s: string) => setKind(s as Infrastructure);
  const ranked = sorted(kind);
  const filtered = ranked
    .filter(
      (d) =>
        (region === "All regions" || d.region === region) &&
        `${d.name} ${d.region}`.toLowerCase().includes(search.toLowerCase()),
    )
    .slice(0, Number(limit));
  const mapDistrict = (d: District) => {
    setSelected(d);
    navigate("map");
  };
  const kindTabs = (
    <Tabs items={infrastructure} value={kind} onChange={changeKind} />
  );
  return (
    <div className="shell">
      {mobile && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMobile(false)} />}
      <aside className={"sidebar " + (mobile ? "open" : "")}>
        <div className="brand">
          <span className="brand-icon">▲</span>
          <b>TerraSite</b>
        </div>
        <div className="brand-sub">GIS PLANNING PLATFORM</div>
        <nav>
          {pages.map(([key, label, icon]) => (
            <a
              key={key}
              href={"#" + key}
              onClick={() => setMobile(false)}
              className={page === key ? "selected" : ""}
              aria-current={page === key ? "page" : undefined}
            >
              <span className="nav-icon">{icon}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="workspace">
          <div className="avatar">TS</div>
          <div>
            <b>Research workspace</b>
            <small>Kazakhstan</small>
          </div>
        </div>
      </aside>
      <main>
        <header>
          <div className="heading">
            <button
              className="menu"
              aria-label="Open navigation"
              onClick={() => setMobile(!mobile)}
            >
              ☰
            </button>
            <div>
              <h1>{info[3]}</h1>
              <p>{info[4]}</p>
            </div>
          </div>
          <button
            className="outline"
            onClick={() =>
              exportRanks(kind, page === "rankings" ? filtered : ranked)
            }
          >
            ↓ Export demo CSV
          </button>
        </header>
        <div className="content">
          <div className="notice">
            <span className="dot" /> Demonstration dataset · scientific results
            are not yet connected
          </div>
          {page === "dashboard" && (
            <>
              <div className="three">
                {infrastructure.map((k, i) => (
                  <button
                    key={k}
                    className="feature"
                    onClick={() => {
                      setKind(k);
                      navigate("map");
                    }}
                  >
                    <span className="feature-icon">{["☀", "≋", "♧"][i]}</span>
                    <span>
                      <b>{k}</b>
                      <small>
                        {
                          [
                            "Solar resource & infrastructure",
                            "Wind resource & terrain",
                            "Water, climate & accessibility",
                          ][i]
                        }
                      </small>
                      <strong>Explore map →</strong>
                    </span>
                  </button>
                ))}
              </div>
              <div className="layout">
                <Panel
                  title="National suitability atlas"
                  subtitle="Select infrastructure type to explore the demo map"
                >
                  <div className="inline-tabs">{kindTabs}</div>
                  <MapView kind={kind} onSelect={mapDistrict} />
                  <Legend />
                  <button className="text-link" onClick={() => navigate("map")}>
                    Map explorer →
                  </button>
                </Panel>
                <Panel
                  title="District ranking"
                  subtitle={`Top districts · ${kind}`}
                >
                  <div className="ranking-list">
                    {ranked.slice(0, 5).map((d, i) => (
                      <button onClick={() => mapDistrict(d)} key={d.id}>
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <b>{d.name}</b>
                          <Bar value={d.scores[kind]} />
                        </div>
                        <strong>{d.scores[kind]}</strong>
                      </button>
                    ))}
                  </div>
                  <button
                    className="text-link"
                    onClick={() => navigate("rankings")}
                  >
                    View full ranking →
                  </button>
                </Panel>
              </div>
              <div className="four">
                <Metric
                  label="Study scope"
                  value="17 regions"
                  detail="Planned coverage"
                />
                <Metric
                  label="Spatial resolution"
                  value="~1 km² grid"
                  detail="Planned analysis"
                />
                <Metric label="Infrastructure types" value="3" />
                <Metric label="Method" value="GIS–MCDM" />
              </div>
            </>
          )}
          {page === "map" && (
            <>
              <div className="toolbar">
                <input
                  placeholder="Search district"
                  aria-label="Search district"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    const match = districts.find(
                      (d) =>
                        d.name.toLowerCase() === e.target.value.toLowerCase(),
                    );
                    if (match) setSelected(match);
                  }}
                />
                <select
                  aria-label="Select district"
                  value={selected.id}
                  onChange={(e) =>
                    setSelected(districts[Number(e.target.value) - 1])
                  }
                >
                  {districts
                    .filter(
                      (d) =>
                        !search ||
                        d.name.toLowerCase().includes(search.toLowerCase()) ||
                        d.id === selected.id,
                    )
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                </select>
                {kindTabs}
              </div>
              <div className="layout">
                <Panel
                  title="Suitability map"
                  subtitle="Select a district to inspect its synthetic score"
                >
                  <div className="map-tools">
                    <label>
                      <input
                        type="checkbox"
                        checked={suitability}
                        onChange={(e) => setSuitability(e.target.checked)}
                      />{" "}
                      Suitability
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        checked={boundaries}
                        onChange={(e) => setBoundaries(e.target.checked)}
                      />{" "}
                      District boundaries
                    </label>
                    <div>
                      <button
                        aria-label="Zoom out"
                        onClick={() => setZoom((z) => Math.max(0.8, z - 0.2))}
                      >
                        −
                      </button>
                      <button
                        aria-label="Reset zoom"
                        onClick={() => setZoom(1)}
                      >
                        1×
                      </button>
                      <button
                        aria-label="Zoom in"
                        onClick={() => setZoom((z) => Math.min(2, z + 0.2))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <MapView
                    kind={kind}
                    selected={selected.id}
                    onSelect={setSelected}
                    zoom={zoom}
                    boundaries={boundaries}
                    showSuitability={suitability}
                  />
                  <Legend />
                </Panel>
                <Panel
                  title="Selected area"
                  subtitle={`${selected.region} · ${kind}`}
                >
                  <h3>{selected.name}</h3>
                  <div className="score">
                    <small>Suitability score</small>
                    <strong>
                      {selected.scores[kind]}
                      <small> / 100</small>
                    </strong>
                    <b>{scoreClass(selected.scores[kind])}</b>
                  </div>
                  <h3>Key criteria</h3>
                  {[
                    "Resource availability",
                    "Terrain slope",
                    "Grid proximity",
                    "Road proximity",
                  ].map((s, i) => (
                    <div className="criterion" key={s}>
                      <span>{s}</span>
                      <b>{Math.max(0, selected.scores[kind] - i * 7)}</b>
                      <Bar value={Math.max(0, selected.scores[kind] - i * 7)} />
                    </div>
                  ))}
                  <p className="muted">No actual GIS assessment yet.</p>
                  <button
                    className="primary full"
                    onClick={() => navigate("rankings")}
                  >
                    View district ranking →
                  </button>
                </Panel>
              </div>
            </>
          )}
          {page === "rankings" && (
            <>
              <div className="toolbar">
                {kindTabs}
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  aria-label="Region"
                >
                  {[
                    "All regions",
                    ...new Set(districts.map((d) => d.region)),
                  ].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <select
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  aria-label="Number of results"
                >
                  <option value="10">Top 10</option>
                  <option value="17">All 17</option>
                </select>
                <input
                  placeholder="Search district"
                  aria-label="Search rankings"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="three">
                <Metric label="Demo districts" value={districts.length} />
                <Metric
                  label="Best example score"
                  value={`${ranked[0].scores[kind]} / 100`}
                />
                <Metric
                  label="Planned method"
                  value="AHP"
                  detail="Weighted multi-criteria overlay"
                />
              </div>
              <Panel
                title="Ranked districts"
                subtitle="Synthetic data for UI review only"
              >
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Rank",
                          "District",
                          "Region",
                          "Suitability score",
                          "Class",
                          "Details",
                        ].map((c) => (
                          <th key={c}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((d) => (
                        <tr key={d.id}>
                          <td>{ranked.indexOf(d) + 1}</td>
                          <td>
                            <b>{d.name}</b>
                          </td>
                          <td>{d.region}</td>
                          <td>
                            <div className="table-score">
                              <Bar value={d.scores[kind]} />
                              <b>{d.scores[kind]}</b>
                            </div>
                          </td>
                          <td>{scoreClass(d.scores[kind])}</td>
                          <td>
                            <button
                              className="text-link"
                              onClick={() => mapDistrict(d)}
                            >
                              View map →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!filtered.length && (
                    <p className="empty">No districts match your filters.</p>
                  )}
                </div>
                <p className="muted">Showing {filtered.length} demo entries</p>
              </Panel>
            </>
          )}
          {page === "comparison" && (
            <>
              <div className="toolbar">
                {compare.map((id, i) => (
                  <select
                    key={i}
                    aria-label={`Comparison district ${i + 1}`}
                    value={id}
                    onChange={(e) =>
                      setCompare((a) =>
                        a.map((v, j) => (j === i ? Number(e.target.value) : v)),
                      )
                    }
                  >
                    {districts.map((d, j) => (
                      <option
                        key={d.id}
                        value={j}
                        disabled={compare.includes(j) && j !== id}
                      >
                        {d.name}
                      </option>
                    ))}
                  </select>
                ))}
              </div>
              <div className="layout">
                <Panel
                  title="Suitability by infrastructure"
                  subtitle="Illustrative normalized scores · 0–100"
                >
                  <div className="chart">
                    {infrastructure.map((k) => (
                      <div className="chart-group" key={k}>
                        <div className="chart-bars">
                          {compare.map((id, i) => (
                            <div
                              key={i}
                              style={{
                                height: `${districts[id].scores[k]}%`,
                                background: ["#147c65", "#64a2ad", "#d5a44e"][
                                  i
                                ],
                              }}
                            >
                              <b>{districts[id].scores[k]}</b>
                            </div>
                          ))}
                        </div>
                        <span>{k}</span>
                      </div>
                    ))}
                  </div>
                </Panel>
                <Panel
                  title="Comparison details"
                  subtitle="Selected demo districts"
                >
                  {compare.map((id, i) => (
                    <div className="compare-item" key={i}>
                      <i
                        style={{
                          background: ["#147c65", "#64a2ad", "#d5a44e"][i],
                        }}
                      />
                      <div>
                        <b>{districts[id].name}</b>
                        <p>{districts[id].region}</p>
                      </div>
                    </div>
                  ))}
                </Panel>
              </div>
              <Panel title="Score comparison">
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Infrastructure</th>
                        {compare.map((id) => (
                          <th key={id}>{districts[id].name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {infrastructure.map((k) => (
                        <tr key={k}>
                          <td>{k}</td>
                          {compare.map((id) => (
                            <td key={id}>
                              <div className="table-score">
                                <Bar value={districts[id].scores[k]} />
                                {districts[id].scores[k]}
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>
            </>
          )}
          {page === "colocation" && (
            <>
              <div className="toolbar">
                <Tabs
                  items={["Solar PV", "Onshore wind"]}
                  value={overlapKind}
                  onChange={(s) => setOverlapKind(s as Infrastructure)}
                />
                <span className="muted">Greenhouses + {overlapKind}</span>
              </div>
              <div className="layout">
                <Panel
                  title="Co-location hotspots"
                  subtitle="Schematic overlap · not a spatial assessment"
                >
                  <MapView kind={overlapKind} overlap onSelect={mapDistrict} />
                  <Legend />
                </Panel>
                <Panel
                  title="Overlap analysis"
                  subtitle="Demo districts with both scores ≥ 70"
                >
                  {districts
                    .filter(
                      (d) =>
                        d.scores[overlapKind] >= 70 &&
                        d.scores.Greenhouses >= 70,
                    )
                    .map((d) => (
                      <div className="criterion" key={d.id}>
                        <span>{d.name}</span>
                        <b>
                          {Math.min(
                            d.scores[overlapKind],
                            d.scores.Greenhouses,
                          )}
                        </b>
                        <Bar
                          value={Math.min(
                            d.scores[overlapKind],
                            d.scores.Greenhouses,
                          )}
                        />
                      </div>
                    ))}
                  <div className="score">
                    <small>Demo overlap count</small>
                    <strong>
                      {
                        districts.filter(
                          (d) =>
                            d.scores[overlapKind] >= 70 &&
                            d.scores.Greenhouses >= 70,
                        ).length
                      }
                    </strong>
                  </div>
                  <button
                    className="primary full"
                    onClick={() => {
                      setKind(overlapKind);
                      navigate("map");
                    }}
                  >
                    View districts on map →
                  </button>
                </Panel>
              </div>
            </>
          )}
          {page === "validation" && (
            <>
              <div className="toolbar">
                {kindTabs}
                <span className="muted">Awaiting research results</span>
              </div>
              <div className="three">
                <Metric
                  label="Reference sites"
                  value="—"
                  detail="Planned: documented sites"
                />
                <Metric
                  label="Hit-rate (top 2 classes)"
                  value="—"
                  detail="Not yet calculated"
                />
                <Metric label="AUROC" value="—" detail="Not yet calculated" />
              </div>
              <div className="layout">
                <Panel
                  title="Facility overlay"
                  subtitle="Example markers only; no real reference facilities"
                >
                  <MapView kind={kind} markers />
                  <Legend />
                </Panel>
                <Panel
                  title="ROC curve"
                  subtitle="Placeholder — no model results"
                >
                  <div className="roc">
                    <svg
                      viewBox="0 0 300 270"
                      aria-label="Empty ROC axes and random baseline"
                      role="img"
                    >
                      <path d="M35 15 V235 H285" fill="none" stroke="#798f8a" />
                      <path
                        d="M35 235 L285 15"
                        stroke="#798f8a"
                        fill="none"
                        strokeDasharray="5 5"
                      />
                      <text x="135" y="258">
                        False positive rate
                      </text>
                      <text x="4" y="12">
                        TPR
                      </text>
                      <text x="18" y="245">
                        0
                      </text>
                      <text x="273" y="245">
                        1
                      </text>
                    </svg>
                  </div>
                  <p className="muted">
                    No AUROC reported until validation is complete.
                  </p>
                </Panel>
              </div>
            </>
          )}
          {page === "sensitivity" && (
            <>
              <div className="toolbar">
                {kindTabs}
                <span className="muted">Synthetic scenario</span>
              </div>
              <div className="three">
                <Metric
                  label="Spearman correlation"
                  value="—"
                  detail="Awaiting model results"
                />
                <Metric
                  label="Top-10 Jaccard"
                  value="—"
                  detail="Awaiting model results"
                />
                <Metric
                  label="Weight perturbation"
                  value="±20%"
                  detail="Planned experiment"
                />
              </div>
              <div className="layout">
                <Panel
                  title="Scenario preview"
                  subtitle="Illustration of user-selected weight distribution"
                >
                  {scenario ? (
                    <div>
                      {weights.map((w, i) => (
                        <div key={i} className="criterion">
                          <span>
                            {
                              [
                                "Resource",
                                "Slope",
                                "Grid distance",
                                "Road access",
                                "Other criteria",
                              ][i]
                            }
                          </span>
                          <b>
                            {Math.round(
                              (w /
                                Math.max(
                                  1,
                                  weights.reduce((a, b) => a + b, 0),
                                )) *
                                100,
                            )}
                            %
                          </b>
                          <Bar
                            value={
                              (w /
                                Math.max(
                                  1,
                                  weights.reduce((a, b) => a + b, 0),
                                )) *
                              100
                            }
                          />
                        </div>
                      ))}
                      <p className="muted">
                        Normalized input weights only; ranking recalculation
                        requires the model.
                      </p>
                    </div>
                  ) : (
                    <p className="empty">
                      Adjust the criteria weights, then preview the normalized
                      values.
                    </p>
                  )}
                </Panel>
                <Panel
                  title="Weight perturbation"
                  subtitle="Adjust demonstration inputs"
                >
                  {weights.map((w, i) => (
                    <label className="slider" key={i}>
                      <span>
                        {
                          [
                            "Resource availability",
                            "Slope",
                            "Distance to grid",
                            "Road accessibility",
                            "Other criteria",
                          ][i]
                        }{" "}
                        <b>{w}%</b>
                      </span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={w}
                        onChange={(e) => {
                          setWeights((a) =>
                            a.map((v, j) =>
                              i === j ? Number(e.target.value) : v,
                            ),
                          );
                          setScenario(false);
                        }}
                      />
                    </label>
                  ))}
                  <button
                    className="primary full"
                    disabled={weights.every((w) => !w)}
                    onClick={() => setScenario(true)}
                  >
                    Preview normalized weights
                  </button>
                  <button
                    className="text-link"
                    onClick={() => {
                      setWeights([30, 20, 18, 12, 20]);
                      setScenario(false);
                    }}
                  >
                    Reset weights
                  </button>
                </Panel>
              </div>
            </>
          )}
          {page === "methodology" && (
            <>
              <Panel
                title="Analysis pipeline"
                subtitle="From source data to decision-support outputs"
              >
                <div className="pipeline">
                  {[
                    "Open datasets",
                    "GIS processing",
                    "MCDM scoring",
                    "District ranking",
                    "Validation",
                  ].map((s, i) => (
                    <div key={s}>
                      <b>{s}</b>
                      <small>
                        {
                          [
                            "Raster & vector layers",
                            "Aligned grid",
                            "AHP & constraints",
                            "Zonal aggregation",
                            "Facilities & sensitivity",
                          ][i]
                        }
                      </small>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel
                title="Proposed open data sources"
                subtitle="Dataset availability and licensing to be confirmed by the research team"
              >
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Source</th>
                        <th>Layer / variable</th>
                        <th>Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sources.map(([a, b, c]) => (
                        <tr key={a}>
                          <td>
                            <b>{a}</b>
                          </td>
                          <td>{b}</td>
                          <td>{c}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>
              <Panel title="Known limitations">
                <ul className="limitations">
                  <li>
                    Screening tool, not a substitute for engineering feasibility
                    or permitting.
                  </li>
                  <li>
                    Current maps and scores are synthetic; actual layers and
                    boundaries are not connected.
                  </li>
                  <li>
                    Model validation and sensitivity analysis are pending real
                    research results.
                  </li>
                </ul>
              </Panel>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
