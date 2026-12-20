import { useMemo, useRef, useState } from "react";
import regionData from "./kazakhstan-regions.json";
import type { District, Infrastructure } from "./data";
import {useTranslation} from "./i18n";

type Region = { name_en: string; name_kk: string; pcode: string; path: string; cx: number; cy: number };
const revision = "4d5164ed524f2ec3762ebdbb20f3a1b5767e1ab0";
const source = `https://github.com/galymorg/new_qazaqstan_GeoJSON/tree/${revision}`;
const osm = "https://www.openstreetmap.org/export/embed.html?bbox=45.0%2C39.5%2C88.0%2C56.5&layer=mapnik";
export function MapView({ kind, zoom = 1, boundaries = true, showSuitability = true, overlap = false, markers = false }: {
  kind: Infrastructure; selected?: number; onSelect?: (d: District) => void;
  zoom?: number; boundaries?: boolean; showSuitability?: boolean; overlap?: boolean; markers?: boolean;
}) {
  const {lang,t}=useTranslation();
  const regions: Region[] = regionData;
  const russian:Record<string,string>={"Abay":"Абай","Akmola":"Акмолинская","Aktobe":"Актюбинская","Almaty":"Алматинская","Atyrau":"Атырауская","West Kazakhstan":"Западно-Казахстанская","Zhambyl":"Жамбылская","Zhetysu":"Жетысу","Karagandy":"Карагандинская","Kostanay":"Костанайская","Kyzylorda":"Кызылординская","Mangystau":"Мангистауская","Pavlodar":"Павлодарская","North Kazakhstan":"Северо-Казахстанская","Turkestan":"Туркестанская","Ulytau":"Улытау","East Kazakhstan":"Восточно-Казахстанская","Astana (city)":"Астана (город)","Almaty (city)":"Алматы (город)","Shymkent (city)":"Шымкент (город)"};
  const regionName=(r:Region)=>lang==="kk"?r.name_kk:lang==="ru"?(russian[r.name_en] || r.name_en):r.name_en;

  const [mode, setMode] = useState<"regions" | "street">("regions");
  const [active, setActive] = useState<Region | null>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);
  const moved = useRef(false);
  const bounds = useMemo(() => {
    const points = regions.flatMap(r => Array.from(r.path.matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g), m => [Number(m[1]), Number(m[2])]));
    if (!points.length) return { x: 0, y: 0, w: 600, h: 330 };
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    return { x: Math.min(...xs)-12, y: Math.min(...ys)-12, w: Math.max(...xs)-Math.min(...xs)+24, h: Math.max(...ys)-Math.min(...ys)+24 };
  }, [regions]);
  const effective = scale * zoom;
  const reset = () => { setScale(1); setOffset({ x: 0, y: 0 }); };
  const selection = active && regions.find(r => r.pcode === active.pcode);
  return <div className="geo-map">
    <div className="geo-map-toolbar">
      <div className="geo-map-tabs">
        <button aria-pressed={mode === "regions"} onClick={() => setMode("regions")}>{t("Regions")}</button>
        <button aria-pressed={mode === "street"} onClick={() => setMode("street")}>OpenStreetMap</button>
      </div>
      {mode === "regions" && regions.length > 0 && <select aria-label={t("Select administrative region")} value={selection?.pcode ?? ""} onChange={e => setActive(regions.find(r => r.pcode === e.target.value) ?? null)}>
        <option value="">{t("Select region")}</option>{regions.map(r => <option key={r.pcode} value={r.pcode}>{regionName(r)}</option>)}
      </select>}
    </div>
    <div className="geo-map-stage">
      {mode === "street" ? <iframe title={t("Interactive OpenStreetMap of Kazakhstan")} src={osm} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /> : regions.length ? <>
        <svg viewBox={`${bounds.x} ${bounds.y} ${bounds.w} ${bounds.h}`} aria-label={t("Kazakhstan administrative regions, 2024")} role="group"
          onPointerDown={e => { moved.current = false; drag.current = { x: e.clientX, y: e.clientY, startX: offset.x, startY: offset.y }; }}
          onPointerMove={e => { if (!drag.current || !e.buttons) return; const dx=e.clientX-drag.current.x, dy=e.clientY-drag.current.y; if (Math.abs(dx)+Math.abs(dy)>4) { moved.current=true; const ratio=bounds.w/Math.max(1,e.currentTarget.clientWidth); setOffset({x:drag.current.startX+dx*ratio,y:drag.current.startY+dy*ratio}); } }}
          onPointerUp={() => { drag.current=null; }} onPointerLeave={() => { drag.current=null; }}>
          <g transform={`translate(${bounds.x+bounds.w/2+offset.x} ${bounds.y+bounds.h/2+offset.y}) scale(${effective}) translate(${-bounds.x-bounds.w/2} ${-bounds.y-bounds.h/2})`}>
            {regions.map(r => <path key={r.pcode} d={r.path} fill={active?.pcode===r.pcode?"#20806e":"#b7d7ca"} fillRule="evenodd" stroke={boundaries || active?.pcode===r.pcode?"#fff":"#b7d7ca"} strokeWidth={active?.pcode===r.pcode?1.8:0.8} role="button" tabIndex={0} aria-pressed={active?.pcode===r.pcode} aria-label={`${regionName(r)}, ${r.name_kk}`} className="geo-region" onClick={() => { if (!moved.current) setActive(r); }} onKeyDown={e => { if(e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(r); } }}><title>{regionName(r)}</title></path>)}
            {regions.map(r => <text key={r.pcode} x={r.cx} y={r.cy} textAnchor="middle" className="geo-label" fill={active?.pcode===r.pcode?"white":"#21453d"}>{regionName(r)}</text>)}
          </g>
        </svg>
        <div className="geo-zoom"><button aria-label={t("Zoom in on geographic map")} onClick={() => setScale(s=>Math.min(3,s+0.25))}>+</button><button aria-label={t("Zoom out on geographic map")} onClick={() => setScale(s=>Math.max(0.75,s-0.25))}>−</button><button aria-label={t("Reset geographic map")} onClick={reset}>⌂</button></div>
      </> : <div className="geo-loading" role="status">{t("Loading administrative boundaries…")}</div>}
    </div>
    <div className="geo-map-detail">
      <div><strong>{selection ? regionName(selection) : t("Kazakhstan")}</strong><small>{selection ? `${t("Administrative code")}: ${selection.pcode}` : t("17 regions + 3 cities · ADM1 (2024)")}</small></div>
      <div><strong>{t(overlap ? "Co-location analysis" : markers ? "Facility validation" : kind)}</strong><small>{t(showSuitability ? "Scientific results not connected" : "Geographic reference only")}</small></div>
    </div>
    <div className="geo-credit">{t("Simplified regional boundaries:") + " "}<a href={source} target="_blank" rel="noreferrer">geokz 2024 / galymorg (MIT)</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a></div>
  </div>;
}
