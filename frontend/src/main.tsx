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
import { MapView } from "./KazakhstanMap";
import { LanguageContext, useTranslation, readPreference, savePreference, type Language, type Theme } from "./i18n";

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
  const {t}=useTranslation();
  return (
    <section className={"panel " + className}>
      <div className="panel-heading">
        <h2>{t(title)}</h2>
        {subtitle && <p>{t(subtitle)}</p>}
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
  const {t}=useTranslation();
  return (
    <div className="tabs">
      {items.map((item) => (
        <button
          key={item}
          aria-pressed={value === item}
          className={value === item ? "active" : ""}
          onClick={() => onChange(item)}
        >
          {t(item)}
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
  const {t}=useTranslation();
  return (
    <div className="metric">
      <span>{t(label)}</span>
      <strong>{typeof value === "string" ? t(value) : value}</strong>
      {detail && <small>{t(detail)}</small>}
    </div>
  );
}
function App({setLanguage, theme, setTheme}: {setLanguage:(lang:Language)=>void; theme:Theme; setTheme:(theme:Theme)=>void}) {
  const {lang, t} = useTranslation();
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
  useEffect(() => {
    if (!mobile) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setMobile(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [mobile]);
  const info = pages.find((p) => p[0] === page)!;
  const changeKind = (s: string) => setKind(s as Infrastructure);
  const ranked = sorted(kind);
  const filtered = ranked
    .filter(
      (d) =>
        (region === "All regions" || d.region === region) &&
        `${d.name} ${d.region} ${t(d.name)} ${t(d.region)}`.toLowerCase().includes(search.toLowerCase()),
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
      {mobile && <button className="nav-backdrop" aria-label={t("Close navigation")} onClick={() => setMobile(false)} />}
      <aside id="site-navigation" className={"sidebar " + (mobile ? "open" : "")}>
        <div className="brand">
          <span className="brand-icon">▲</span>
          <b>TerraSite</b>
        </div>
        <div className="brand-sub">{t("GIS PLANNING PLATFORM")}</div>
        <nav aria-label={t("Main navigation")}>
          {pages.map(([key, label, icon]) => (
            <a
              key={key}
              href={"#" + key}
              onClick={() => setMobile(false)}
              className={page === key ? "selected" : ""}
              aria-current={page === key ? "page" : undefined}
            >
              <span className="nav-icon">{icon}</span>
              {t(label)}
            </a>
          ))}
        </nav>
        <div className="workspace">
          <div className="avatar">TS</div>
          <div>
            <b>{t("Research workspace")}</b>
            <small>{t("Kazakhstan")}</small>
          </div>
        </div>
      </aside>
      <main>
        <header>
          <div className="heading">
            <button
              className="menu"
              aria-label={t(mobile ? "Close navigation" : "Open navigation")}
              aria-expanded={mobile}
              aria-controls="site-navigation"
              onClick={() => setMobile(!mobile)}
            >
              ☰
            </button>
            <div>
              <h1>{t(info[3])}</h1>
              <p>{t(info[4])}</p>
            </div>
          </div>
          <div className="header-actions">
            <div className="preferences">
              <select aria-label={t("Language")} value={lang} onChange={e=>setLanguage(e.target.value as Language)}><option value="kk">ҚАЗ</option><option value="en">EN</option><option value="ru">РУС</option></select>
              <button className="theme-toggle" type="button" aria-label={t(theme === "light" ? "Dark theme" : "Light theme")} title={t(theme === "light" ? "Dark theme" : "Light theme")} aria-pressed={theme === "dark"} onClick={()=>setTheme(theme === "light" ? "dark" : "light")}>{theme === "dark" ? "☀" : "☾"}</button>
            </div>
          <button
            className="outline"
            onClick={() =>
              exportRanks(kind, page === "rankings" ? filtered : ranked)
            }
          >{t("↓ Export demo CSV") + " "}</button>
          </div>
        </header>
        <div className="content">
          <div className="notice">
            <span className="dot" />{t("Demonstration dataset · scientific results are not yet connected") + " "}</div>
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
                      <b>{t(k)}</b>
                      <small>{t([
                            "Solar resource & infrastructure",
                            "Wind resource & terrain",
                            "Water, climate & accessibility",
                          ][i])}</small>
                      <strong>{t("Explore map →")}</strong>
                    </span>
                  </button>
                ))}
              </div>
              <div className="layout">
                <Panel
                  title={t("National suitability atlas")}
                  subtitle="Administrative boundaries and geographic context"
                >
                  <div className="inline-tabs">{kindTabs}</div>
                  <MapView kind={kind} onSelect={mapDistrict} />
                  
                  <button className="text-link" onClick={() => navigate("map")}>{t("Map explorer →") + " "}</button>
                </Panel>
                <Panel
                  title={t("District ranking")}
                  subtitle={`${t("Top districts")} · ${t(kind)}`}
                >
                  <div className="ranking-list">
                    {ranked.slice(0, 5).map((d, i) => (
                      <button onClick={() => mapDistrict(d)} key={d.id}>
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <b>{t(d.name)}</b>
                          <Bar value={d.scores[kind]} />
                        </div>
                        <strong>{d.scores[kind]}</strong>
                      </button>
                    ))}
                  </div>
                  <button
                    className="text-link"
                    onClick={() => navigate("rankings")}
                  >{t("View full ranking →") + " "}</button>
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
                  placeholder={t("Search demo district")}
                  aria-label={t("Search demo district")}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    const match = districts.find(
                      (d) =>
                        [d.name, t(d.name)].some(name=>name.toLowerCase() === e.target.value.toLowerCase()),
                    );
                    if (match) setSelected(match);
                  }}
                />
                <select
                  aria-label={t("Select demo district")}
                  value={selected.id}
                  onChange={(e) =>
                    setSelected(districts[Number(e.target.value) - 1])
                  }
                >
                  {districts
                    .filter(
                      (d) =>
                        !search ||
                        [d.name, t(d.name)].some(name=>name.toLowerCase().includes(search.toLowerCase())) ||
                        d.id === selected.id,
                    )
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {t(d.name)}
                      </option>
                    ))}
                </select>
                {kindTabs}
              </div>
              <div className="layout">
                <Panel
                  title={t("Suitability map")}
                  subtitle="Explore real administrative regions. Model results are pending."
                >
                  <div className="map-tools">
                    <label>
                      <input
                        type="checkbox"
                        checked={suitability}
                        onChange={(e) => setSuitability(e.target.checked)}
                      />{" "}{t("Suitability") + " "}</label>
                    <label>
                      <input
                        type="checkbox"
                        checked={boundaries}
                        onChange={(e) => setBoundaries(e.target.checked)}
                      />{" "}{t("Regional boundaries") + " "}</label>
                    <div>
                      <button
                        aria-label={t("Zoom out")}
                        onClick={() => setZoom((z) => Math.max(0.8, z - 0.2))}
                      >
                        −
                      </button>
                      <button
                        aria-label={t("Reset zoom")}
                        onClick={() => setZoom(1)}
                      >
                        1×
                      </button>
                      <button
                        aria-label={t("Zoom in")}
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
                  
                </Panel>
                <Panel
                  title={t("Demo district (not a mapped region)")}
                  subtitle={`${t(selected.region)} · ${t(kind)}`}
                >
                  <h3>{t(selected.name)}</h3>
                  <div className="score">
                    <small>{t("Suitability score")}</small>
                    <strong>
                      {selected.scores[kind]}
                      <small> / 100</small>
                    </strong>
                    <b>{t(scoreClass(selected.scores[kind]))}</b>
                  </div>
                  <h3>{t("Key criteria")}</h3>
                  {[
                    "Resource availability",
                    "Terrain slope",
                    "Grid proximity",
                    "Road proximity",
                  ].map((s, i) => (
                    <div className="criterion" key={s}>
                      <span>{t(s)}</span>
                      <b>{Math.max(0, selected.scores[kind] - i * 7)}</b>
                      <Bar value={Math.max(0, selected.scores[kind] - i * 7)} />
                    </div>
                  ))}
                  <p className="muted">{t("No actual GIS assessment yet.")}</p>
                  <button
                    className="primary full"
                    onClick={() => navigate("rankings")}
                  >{t("View district ranking →") + " "}</button>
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
                  aria-label={t("Region")}
                >
                  {[
                    "All regions",
                    ...new Set(districts.map((d) => d.region)),
                  ].map((r) => (
                    <option key={r} value={r}>{t(r)}</option>
                  ))}
                </select>
                <select
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  aria-label={t("Number of results")}
                >
                  <option value="10">{t("Top 10")}</option>
                  <option value="17">{t("All 17")}</option>
                </select>
                <input
                  placeholder={t("Search demo district")}
                  aria-label={t("Search rankings")}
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
                title={t("Ranked districts")}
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
                          <th key={c}>{t(c)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((d) => (
                        <tr key={d.id}>
                          <td>{ranked.indexOf(d) + 1}</td>
                          <td>
                            <b>{t(d.name)}</b>
                          </td>
                          <td>{t(d.region)}</td>
                          <td>
                            <div className="table-score">
                              <Bar value={d.scores[kind]} />
                              <b>{d.scores[kind]}</b>
                            </div>
                          </td>
                          <td>{t(scoreClass(d.scores[kind]))}</td>
                          <td>
                            <button
                              className="text-link"
                              onClick={() => mapDistrict(d)}
                            >{t("View map →") + " "}</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!filtered.length && (
                    <p className="empty">{t("No districts match your filters.")}</p>
                  )}
                </div>
                <p className="muted">{t("Showing") + " "}{filtered.length}{" "}{t("demo entries")}</p>
              </Panel>
            </>
          )}
          {page === "comparison" && (
            <>
              <div className="toolbar">
                {compare.map((id, i) => (
                  <select
                    key={i}
                    aria-label={`${t("Comparison district")} ${i + 1}`}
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
                        {t(d.name)}
                      </option>
                    ))}
                  </select>
                ))}
              </div>
              <div className="layout">
                <Panel
                  title={t("Suitability by infrastructure")}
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
                        <span>{t(k)}</span>
                      </div>
                    ))}
                  </div>
                </Panel>
                <Panel
                  title={t("Comparison details")}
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
                        <b>{t(districts[id].name)}</b>
                        <p>{t(districts[id].region)}</p>
                      </div>
                    </div>
                  ))}
                </Panel>
              </div>
              <Panel title={t("Score comparison")}>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>{t("Infrastructure")}</th>
                        {compare.map((id) => (
                          <th key={id}>{t(districts[id].name)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {infrastructure.map((k) => (
                        <tr key={k}>
                          <td>{t(k)}</td>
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
                <span className="muted">{t("Greenhouses")} + {t(overlapKind)}</span>
              </div>
              <div className="layout">
                <Panel
                  title={t("Co-location hotspots")}
                  subtitle="Geographic reference · not a spatial assessment"
                >
                  <MapView kind={(overlapKind)} overlap onSelect={mapDistrict} />
                  
                </Panel>
                <Panel
                  title={t("Overlap analysis")}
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
                        <span>{t(d.name)}</span>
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
                    <small>{t("Demo overlap count")}</small>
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
                  >{t("View districts on map →") + " "}</button>
                </Panel>
              </div>
            </>
          )}
          {page === "validation" && (
            <>
              <div className="toolbar">
                {kindTabs}
                <span className="muted">{t("Awaiting research results")}</span>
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
                  title={t("Facility overlay")}
                  subtitle="Geographic reference; verified facilities are not connected"
                >
                  <MapView kind={kind} markers />
                  
                </Panel>
                <Panel
                  title={t("ROC curve")}
                  subtitle="Placeholder — no model results"
                >
                  <div className="roc">
                    <svg
                      viewBox="0 0 300 270"
                      aria-label={t("Empty ROC axes and random baseline")}
                      role="img"
                    >
                      <path d="M35 15 V235 H285" fill="none" stroke="#798f8a" />
                      <path
                        d="M35 235 L285 15"
                        stroke="#798f8a"
                        fill="none"
                        strokeDasharray="5 5"
                      />
                      <text x="135" y="258">{t("False positive rate") + " "}</text>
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
                  <p className="muted">{t("No AUROC reported until validation is complete.") + " "}</p>
                </Panel>
              </div>
            </>
          )}
          {page === "sensitivity" && (
            <>
              <div className="toolbar">
                {kindTabs}
                <span className="muted">{t("Synthetic scenario")}</span>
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
                  title={t("Scenario preview")}
                  subtitle="Illustration of user-selected weight distribution"
                >
                  {scenario ? (
                    <div>
                      {weights.map((w, i) => (
                        <div key={i} className="criterion">
                          <span>
                            {t([
                                "Resource",
                                "Slope",
                                "Grid distance",
                                "Road access",
                                "Other criteria",
                              ][i])}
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
                      <p className="muted">{t("Normalized input weights only; ranking recalculation requires the model.") + " "}</p>
                    </div>
                  ) : (
                    <p className="empty">{t("Adjust the criteria weights, then preview the normalized values.") + " "}</p>
                  )}
                </Panel>
                <Panel
                  title={t("Weight perturbation")}
                  subtitle="Adjust demonstration inputs"
                >
                  {weights.map((w, i) => (
                    <label className="slider" key={i}>
                      <span>
                        {t([
                            "Resource availability",
                            "Slope",
                            "Distance to grid",
                            "Road accessibility",
                            "Other criteria",
                          ][i])}{" "}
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
                  >{t("Preview normalized weights") + " "}</button>
                  <button
                    className="text-link"
                    onClick={() => {
                      setWeights([30, 20, 18, 12, 20]);
                      setScenario(false);
                    }}
                  >{t("Reset weights") + " "}</button>
                </Panel>
              </div>
            </>
          )}
          {page === "methodology" && (
            <>
              <Panel
                title={t("Analysis pipeline")}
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
                      <b>{t(s)}</b>
                      <small>
                        {t([
                            "Raster & vector layers",
                            "Aligned grid",
                            "AHP & constraints",
                            "Zonal aggregation",
                            "Facilities & sensitivity",
                          ][i])}
                      </small>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel
                title={t("Proposed open data sources")}
                subtitle="Dataset availability and licensing to be confirmed by the research team"
              >
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>{t("Source")}</th>
                        <th>{t("Layer / variable")}</th>
                        <th>{t("Use")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sources.map(([a, b, c]) => (
                        <tr key={a}>
                          <td>
                            <b>{t(a)}</b>
                          </td>
                          <td>{t(b)}</td>
                          <td>{t(c)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>
              <Panel title={t("Known limitations")}>
                <ul className="limitations">
                  <li>{t("Screening tool, not a substitute for engineering feasibility or permitting.") + " "}</li>
                  <li>{t("Regional boundaries are geographic reference data; district scores and analytical layers are demonstration data only.") + " "}</li>
                  <li>{t("Model validation and sensitivity analysis are pending real research results.") + " "}</li>
                </ul>
              </Panel>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
function Root() {
  const [language,setLanguage]=useState<Language>(() => readPreference("terrasite-language",["en","ru","kk"],"en"));
  const [theme,setTheme]=useState<Theme>(() => readPreference("terrasite-theme",["light","dark"],"light"));
  useEffect(()=>{ document.documentElement.lang=language; savePreference("terrasite-language",language); },[language]);
  useEffect(()=>{ document.documentElement.dataset.theme=theme; savePreference("terrasite-theme",theme); },[theme]);
  return <LanguageContext.Provider value={language}><App setLanguage={setLanguage} theme={theme} setTheme={setTheme}/></LanguageContext.Provider>;
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
