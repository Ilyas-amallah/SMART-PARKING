import { useEffect, useState } from "react";
import { getAllPlaces } from "../API/parkPlaceApi";

/* ── Inject styles once ── */
if (typeof document !== "undefined" && !document.getElementById("scp-parking-styles")) {
  const s = document.createElement("style");
  s.id = "scp-parking-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700&display=swap');

    @keyframes scp-fadein  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
    @keyframes scp-scalein { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:scale(1)} }
    @keyframes scp-pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.82)} }
    @keyframes scp-shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position:  400px 0; }
    }

    .scp-place-card {
      transition: transform .18s, box-shadow .18s;
      cursor: default;
    }
    .scp-place-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 28px rgba(26,58,108,.12) !important;
    }

    .scp-filter-btn { transition: background .15s, color .15s, border-color .15s; }
    .scp-filter-btn:hover { background: #EEF5FC !important; }
    .scp-filter-btn.active {
      background: #2E6DB4 !important;
      color: #fff !important;
      border-color: #2E6DB4 !important;
    }

    .scp-search:focus {
      border: 2px solid #2E6DB4 !important;
      box-shadow: 0 0 0 3px #D6E8F8 !important;
      outline: none;
    }

    .scp-skeleton {
      background: linear-gradient(90deg, #EEF5FC 25%, #D6E8F8 50%, #EEF5FC 75%);
      background-size: 400px 100%;
      animation: scp-shimmer 1.4s infinite;
      border-radius: 8px;
    }

    /* Grid responsive */
    .scp-places-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 14px;
    }
  `;
  document.head.appendChild(s);
}

/* ── Status config ── */
const STATUS = {
  free: {
    label: "Libre",
    bg: "#DCFCE7", color: "#1A6B3A",
    iconBg: "#BBF7D0", borderTop: "#1A6B3A",
    dot: "#1A6B3A",
  },
  occupied: {
    label: "Occupé",
    bg: "#FEE2E2", color: "#DC2626",
    iconBg: "#FECACA", borderTop: "#DC2626",
    dot: "#DC2626",
  },
};

const getStatus = (s) => STATUS[s] || {
  label: s, bg: "#F3F4F6", color: "#6B7280",
  iconBg: "#E5E7EB", borderTop: "#9CA3AF", dot: "#9CA3AF",
};

/* ── SVG Icons ── */
const IconParking = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4"/>
    <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
  </svg>
);
const IconFree = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);
const IconCar = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"/>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconGrid = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);
const IconList = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"/>
    <line x1="8" y1="12" x2="21" y2="12"/>
    <line x1="8" y1="18" x2="21" y2="18"/>
    <line x1="3" y1="6" x2="3.01" y2="6"/>
    <line x1="3" y1="12" x2="3.01" y2="12"/>
    <line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);

/* ── Skeleton card ── */
function SkeletonCard() {
  return (
    <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:12, padding:20, overflow:"hidden" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
        <div className="scp-skeleton" style={{ width:40, height:40, borderRadius:10 }} />
        <div className="scp-skeleton" style={{ width:50, height:22, borderRadius:20 }} />
      </div>
      <div className="scp-skeleton" style={{ width:60, height:28, marginBottom:6 }} />
      <div className="scp-skeleton" style={{ width:90, height:14 }} />
    </div>
  );
}

/* ── Place card (grid view) ── */
function PlaceCard({ place, delay }) {
  const st = getStatus(place.status);
  return (
    <div
      className="scp-place-card"
      style={{
        background: "#fff",
        border: "1px solid #E5E7EB",
        borderRadius: 12,
        overflow: "hidden",
        position: "relative",
        animation: `scp-scalein .4s ease ${delay}s both`,
        boxShadow: "0 2px 8px rgba(10,22,40,.05)",
      }}
    >
      {/* Top accent */}
      <div style={{ height: 3, background: st.borderTop }} />

      <div style={{ padding: "16px 16px 14px" }}>
        {/* Header row */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: st.iconBg, color: st.color,
            display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            {place.status === "free" ? <IconFree size={18}/> : <IconCar size={18}/>}
          </div>
          <span style={{
            background: st.bg, color: st.color,
            fontSize: 10, fontWeight: 700,
            padding: "3px 10px", borderRadius: 20,
            letterSpacing: ".06em", textTransform: "uppercase",
          }}>
            {st.label}
          </span>
        </div>

        {/* Place number */}
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 28, fontWeight: 700,
          color: "#1A3A6C", lineHeight: 1,
          marginBottom: 4,
        }}>
          {String(place.id).padStart(2, "0")}
        </div>
        <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily:"Courier New, monospace", letterSpacing:".04em" }}>
          PLACE · #{String(place.id).padStart(3, "0")}
        </div>

        {/* Status dot */}
        <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:12 }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:st.dot,
            animation: place.status === "free" ? "scp-pulse 2s ease-in-out infinite" : "none"
          }} />
          <span style={{ fontSize:12, color:st.color, fontWeight:600 }}>{st.label}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Place row (list view) ── */
function PlaceRow({ place, delay }) {
  const st = getStatus(place.status);
  return (
    <div
      className="scp-place-card"
      style={{
        display:"flex", alignItems:"center", gap:16,
        background:"#fff", border:"1px solid #E5E7EB", borderRadius:10,
        padding:"14px 18px",
        borderLeft:`3px solid ${st.borderTop}`,
        animation:`scp-fadein .35s ease ${delay}s both`,
        boxShadow:"0 2px 6px rgba(10,22,40,.04)",
      }}
    >
      <div style={{
        width:38, height:38, borderRadius:9,
        background: st.iconBg, color: st.color,
        display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
      }}>
        {place.status === "free" ? <IconFree size={17}/> : <IconCar size={17}/>}
      </div>

      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:16, fontWeight:700, color:"#1A3A6C" }}>
            Place {String(place.id).padStart(2,"0")}
          </span>
          <span style={{ fontFamily:"Courier New,monospace", fontSize:11, color:"#9CA3AF" }}>
            #{String(place.id).padStart(3,"0")}
          </span>
        </div>
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
        <div style={{ width:7, height:7, borderRadius:"50%", background:st.dot,
          animation: place.status === "free" ? "scp-pulse 2s ease-in-out infinite" : "none"
        }} />
        <span style={{
          background:st.bg, color:st.color,
          fontSize:10, fontWeight:700,
          padding:"3px 12px", borderRadius:20,
          letterSpacing:".06em", textTransform:"uppercase",
        }}>
          {st.label}
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════
   MAIN COMPONENT
══════════════════════════ */
function Parking() {
  const [places,  setPlaces]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState("all");   // all | free | occupied
  const [search,  setSearch]  = useState("");
  const [view,    setView]    = useState("grid");   // grid | list

  useEffect(() => {
    getAllPlaces().then(res => {
      setPlaces(res.data.data);
      setLoading(false);
    });
  }, []);

  const filtered = places.filter(p => {
    const matchFilter = filter === "all" || p.status === filter;
    const matchSearch = search === "" || String(p.id).includes(search);
    return matchFilter && matchSearch;
  });

  const free     = places.filter(p => p.status === "free").length;
  const occupied = places.filter(p => p.status === "occupied").length;
  const total    = places.length;
  const pct      = total > 0 ? Math.round((occupied / total) * 100) : 0;
  const pctColor = pct >= 90 ? "#DC2626" : pct >= 70 ? "#B45309" : "#1A6B3A";

  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", background:"#F3F4F6", minHeight:"100vh", padding:28, boxSizing:"border-box" }}>

      {/* ── Header ── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:44, height:44, background:"#1A3A6C", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}>
            <IconParking />
          </div>
          <div>
            <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, fontWeight:700, color:"#1A3A6C", margin:0, lineHeight:1.2 }}>
              Places de Parking
            </h1>
            <p style={{ fontSize:12, color:"#6B7280", margin:"3px 0 0" }}>
              {total} places · {free} libres · {occupied} occupées
            </p>
          </div>
        </div>

        {/* Live badge */}
        <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(14,124,134,.1)", border:"1px solid rgba(14,124,134,.35)", borderRadius:20, padding:"6px 14px" }}>
          <div style={{ width:7, height:7, background:"#0E7C86", borderRadius:"50%", animation:"scp-pulse 1.5s ease-in-out infinite" }} />
          <span style={{ fontSize:11, fontWeight:700, color:"#0E7C86", letterSpacing:".06em" }}>LIVE</span>
        </div>
      </div>

      {/* ── Summary cards ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14, marginBottom:20 }}>
        {[
          { label:"Total Places", val:total,    color:"#2E6DB4", bg:"#EEF5FC",  iconBg:"#DBEAFE",  icon:<IconParking /> },
          { label:"Places Libres",   val:free,     color:"#1A6B3A", bg:"#F0FDF4",  iconBg:"#DCFCE7",  icon:<IconFree size={18}/> },
          { label:"Places Occupées", val:occupied, color:"#DC2626", bg:"#FFF5F5",  iconBg:"#FEE2E2",  icon:<IconCar size={18}/> },
        ].map((c, i) => (
          <div key={c.label}
            style={{ background:c.bg, border:"1px solid #E5E7EB", borderRadius:12, padding:"18px 20px",
              animation:`scp-fadein .4s ease ${i*.07}s both`, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:c.color, borderRadius:"12px 12px 0 0" }} />
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
              <div style={{ width:40, height:40, borderRadius:10, background:c.iconBg, color:c.color, display:"flex", alignItems:"center", justifyContent:"center" }}>
                {c.icon}
              </div>
            </div>
            <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:32, fontWeight:700, color:c.color, lineHeight:1 }}>{c.val}</div>
            <div style={{ fontSize:11, color:"#6B7280", fontWeight:600, textTransform:"uppercase", letterSpacing:".05em", marginTop:5 }}>{c.label}</div>
          </div>
        ))}

        {/* Occupancy mini-card */}
        <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:12, padding:"18px 20px", animation:"scp-fadein .4s ease .21s both" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <span style={{ fontSize:11, fontWeight:700, color:"#1E4D8C", textTransform:"uppercase", letterSpacing:".05em" }}>Occupation</span>
            <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:20, fontWeight:700, color:pctColor }}>{pct}%</span>
          </div>
          <div style={{ background:"#EEF5FC", borderRadius:6, height:8, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${pct}%`, background:pctColor, borderRadius:6, transition:"width .8s ease" }} />
          </div>
          <div style={{ display:"flex", gap:10, marginTop:8 }}>
            <span style={{ fontSize:11, color:"#1A6B3A" }}>● {free} libres</span>
            <span style={{ fontSize:11, color:"#DC2626" }}>● {occupied} occupées</span>
          </div>
        </div>
      </div>

      {/* ── Controls bar ── */}
      <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:12, padding:"14px 18px", marginBottom:16,
        display:"flex", alignItems:"center", flexWrap:"wrap", gap:12 }}>

        {/* Search */}
        <div style={{ position:"relative", flex:1, minWidth:160 }}>
          <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", color:"#9CA3AF", pointerEvents:"none" }}>
            <IconSearch />
          </span>
          <input
            className="scp-search"
            placeholder="Chercher par ID…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width:"100%", padding:"8px 10px 8px 34px", fontSize:13, border:"1px solid #D1D5DB",
              borderRadius:8, fontFamily:"'DM Sans',Arial,sans-serif", color:"#111827",
              background:"#fff", boxSizing:"border-box", transition:"border .15s, box-shadow .15s" }}
          />
        </div>

        {/* Filter */}
        <div style={{ display:"flex", gap:6 }}>
          {[
            { key:"all",      label:"Toutes",   count:total    },
            { key:"free",     label:"Libres",   count:free     },
            { key:"occupied", label:"Occupées", count:occupied },
          ].map(f => (
            <button key={f.key}
              className={`scp-filter-btn ${filter === f.key ? "active" : ""}`}
              onClick={() => setFilter(f.key)}
              style={{
                display:"inline-flex", alignItems:"center", gap:6,
                padding:"7px 14px", borderRadius:8, border:"1px solid #D1D5DB",
                background: filter === f.key ? "#2E6DB4" : "#fff",
                color: filter === f.key ? "#fff" : "#374151",
                fontSize:12, fontWeight:600, cursor:"pointer",
                fontFamily:"'DM Sans',Arial,sans-serif",
              }}>
              {f.label}
              <span style={{
                background: filter === f.key ? "rgba(255,255,255,.25)" : "#EEF5FC",
                color: filter === f.key ? "#fff" : "#2E6DB4",
                fontSize:10, fontWeight:700,
                padding:"1px 7px", borderRadius:20,
              }}>{f.count}</span>
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div style={{ display:"flex", gap:4, background:"#F3F4F6", borderRadius:8, padding:4 }}>
          {[
            { key:"grid", icon:<IconGrid /> },
            { key:"list", icon:<IconList /> },
          ].map(v => (
            <button key={v.key}
              onClick={() => setView(v.key)}
              style={{
                width:32, height:32, borderRadius:6, border:"none",
                background: view === v.key ? "#fff" : "transparent",
                color: view === v.key ? "#2E6DB4" : "#9CA3AF",
                display:"flex", alignItems:"center", justifyContent:"center",
                cursor:"pointer",
                boxShadow: view === v.key ? "0 1px 4px rgba(0,0,0,.1)" : "none",
                transition:"background .15s, box-shadow .15s",
              }}>
              {v.icon}
            </button>
          ))}
        </div>

        {/* Count */}
        <span style={{ fontSize:12, color:"#9CA3AF", whiteSpace:"nowrap" }}>
          {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Places grid / list ── */}
      {loading ? (
        <div className="scp-places-grid">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:12, padding:"48px 24px",
          display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#B3D4F0" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>
          <span style={{ fontSize:14, color:"#9CA3AF" }}>Aucune place trouvée</span>
        </div>
      ) : view === "grid" ? (
        <div className="scp-places-grid">
          {filtered.map((place, i) => (
            <PlaceCard key={place.id} place={place} delay={i * 0.03} />
          ))}
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {filtered.map((place, i) => (
            <PlaceRow key={place.id} place={place} delay={i * 0.03} />
          ))}
        </div>
      )}

      {/* ── Footer ── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginTop:28, fontSize:11, color:"#9CA3AF" }}>
        <div style={{ width:6, height:6, background:"#2E6DB4", borderRadius:"50%", opacity:.5 }} />
        FabLab SmartCityParking v1.0 — Gestion des places
      </div>
    </div>
  );
}

export default Parking;