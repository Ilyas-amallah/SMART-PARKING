import { useEffect, useState } from "react";
import { getAllPlaces } from "../API/parkPlaceApi";

/* ── Inject styles once ── */
if (typeof document !== "undefined" && !document.getElementById("scp-home-styles")) {
  const s = document.createElement("style");
  s.id = "scp-home-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:wght@700;800&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes scp-floatin  { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
    @keyframes scp-fadein   { from { opacity:0; } to { opacity:1; } }
    @keyframes scp-scalein  { from { opacity:0; transform:scale(.94); } to { opacity:1; transform:scale(1); } }
    @keyframes scp-pulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.82)} }
    @keyframes scp-ticker   { from{transform:translateX(0)} to{transform:translateX(-50%)} }
    @keyframes scp-bar      { from{width:0} to{width:var(--w)} }
    @keyframes scp-count    { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
    @keyframes scp-glow     { 0%,100%{box-shadow:0 0 0 0 rgba(46,109,180,.35)} 50%{box-shadow:0 0 0 10px rgba(46,109,180,0)} }
    @keyframes scp-hexspin  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes scp-float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }

    .scp-home { font-family:'DM Sans',Arial,sans-serif; background:#F3F4F6; min-height:100vh; overflow-x:hidden; }

    /* Hero */
    .scp-hero {
      background: #0A1628;
      min-height: 92vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      padding: 80px 24px 100px;
    }
    .scp-hero-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(46,109,180,.07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(46,109,180,.07) 1px, transparent 1px);
      background-size: 48px 48px;
    }
    .scp-hero-glow {
      position: absolute;
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(46,109,180,.18) 0%, transparent 70%);
      top: 50%; left: 50%;
      transform: translate(-50%,-50%);
      pointer-events: none;
    }
    .scp-hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      border: 1px solid rgba(14,124,134,.5);
      background: rgba(14,124,134,.12);
      border-radius: 24px;
      padding: 7px 18px;
      margin-bottom: 28px;
      animation: scp-fadein .6s ease;
      position: relative; z-index:2;
    }
    .scp-live-dot { width:7px; height:7px; background:#0E7C86; border-radius:50%; animation:scp-pulse 1.5s ease-in-out infinite; }
    .scp-badge-text { font-size:12px; font-weight:600; color:#5BC8D0; letter-spacing:.08em; text-transform:uppercase; }

    .scp-hero h1 {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: clamp(38px, 6vw, 72px);
      font-weight: 800;
      color: #ffffff;
      text-align: center;
      line-height: 1.1;
      max-width: 780px;
      position: relative; z-index:2;
      animation: scp-floatin .7s ease .1s both;
    }
    .scp-hero h1 span { color: #4A8FD4; }

    .scp-hero-sub {
      font-size: 17px; color: #B3D4F0;
      text-align: center; margin-top: 18px;
      max-width: 520px; line-height: 1.6;
      position: relative; z-index:2;
      animation: scp-floatin .7s ease .2s both;
    }

    .scp-hero-actions {
      display: flex; gap: 14px; margin-top: 36px; flex-wrap:wrap; justify-content:center;
      position: relative; z-index:2;
      animation: scp-floatin .7s ease .3s both;
    }
    .scp-btn-primary {
      display:inline-flex; align-items:center; gap:8px;
      background:#2E6DB4; color:#fff;
      border:none; border-radius:10px;
      padding:13px 28px; font-size:15px; font-weight:600;
      cursor:pointer; font-family:'DM Sans',Arial,sans-serif;
      transition:background .2s, transform .15s;
      animation: scp-glow 2.5s ease-in-out infinite;
    }
    .scp-btn-primary:hover { background:#1E4D8C; transform:translateY(-1px); }
    .scp-btn-outline {
      display:inline-flex; align-items:center; gap:8px;
      background:transparent; color:#B3D4F0;
      border:1px solid rgba(178,212,240,.3); border-radius:10px;
      padding:13px 28px; font-size:15px; font-weight:500;
      cursor:pointer; font-family:'DM Sans',Arial,sans-serif;
      transition:background .2s, border-color .2s;
    }
    .scp-btn-outline:hover { background:rgba(178,212,240,.08); border-color:rgba(178,212,240,.6); }

    /* Floating hexagon icon */
    .scp-hero-icon {
      position:relative; z-index:2;
      margin-bottom: 32px;
      animation: scp-floatin .5s ease both, scp-float 4s ease-in-out 1s infinite;
    }

    /* Stat cards in hero */
    .scp-hero-stats {
      display:flex; gap:16px; margin-top:52px; flex-wrap:wrap; justify-content:center;
      position:relative; z-index:2;
      animation: scp-floatin .7s ease .4s both;
    }
    .scp-hero-stat {
      background:rgba(255,255,255,.05);
      border:1px solid rgba(178,212,240,.15);
      border-radius:14px;
      padding:20px 28px;
      min-width:160px; text-align:center;
      backdrop-filter:blur(8px);
      transition:background .2s, border-color .2s;
    }
    .scp-hero-stat:hover { background:rgba(255,255,255,.09); border-color:rgba(178,212,240,.3); }
    .scp-hero-stat-val {
      font-family:'Playfair Display',Georgia,serif;
      font-size:38px; font-weight:700;
      line-height:1; display:block;
      animation:scp-count .6s ease .5s both;
    }
    .scp-hero-stat-lbl { font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:.07em; margin-top:6px; display:block; }

    /* Ticker */
    .scp-ticker-wrap {
      background:#0F2544; border-top:1px solid rgba(46,109,180,.2); border-bottom:1px solid rgba(46,109,180,.2);
      overflow:hidden; padding:10px 0;
    }
    .scp-ticker { display:flex; gap:0; width:max-content; animation:scp-ticker 28s linear infinite; }
    .scp-ticker-item { display:flex; align-items:center; gap:10px; padding:0 40px; font-size:12px; font-weight:600; color:#4A8FD4; letter-spacing:.06em; text-transform:uppercase; white-space:nowrap; }
    .scp-ticker-sep { color:#1E4D8C; }

    /* Section */
    .scp-section { padding:72px 32px; max-width:1160px; margin:0 auto; }
    .scp-section-label { font-size:11px; font-weight:700; color:#2E6DB4; letter-spacing:.12em; text-transform:uppercase; margin-bottom:10px; }
    .scp-section-title { font-family:'Playfair Display',Georgia,serif; font-size:clamp(26px,4vw,38px); font-weight:700; color:#1A3A6C; line-height:1.2; }
    .scp-section-sub { font-size:15px; color:#6B7280; margin-top:10px; line-height:1.6; max-width:520px; }

    /* Stats section */
    .scp-stats-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:20px; margin-top:40px; }
    .scp-stat-card {
      background:#fff; border:1px solid #E5E7EB; border-radius:14px;
      padding:26px 24px; position:relative; overflow:hidden;
      transition:transform .2s, box-shadow .2s;
      animation:scp-scalein .5s ease both;
    }
    .scp-stat-card:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(26,58,108,.10); }
    .scp-stat-card::before {
      content:''; position:absolute; top:0; left:0; right:0; height:3px;
    }
    .scp-stat-card.blue::before  { background:#2E6DB4; }
    .scp-stat-card.green::before { background:#1A6B3A; }
    .scp-stat-card.teal::before  { background:#0E7C86; }
    .scp-stat-icon { width:44px; height:44px; border-radius:10px; display:flex; align-items:center; justify-content:center; margin-bottom:16px; }
    .scp-stat-num  { font-family:'Playfair Display',Georgia,serif; font-size:40px; font-weight:700; line-height:1; }
    .scp-stat-lbl  { font-size:12px; font-weight:600; color:#6B7280; text-transform:uppercase; letter-spacing:.06em; margin-top:6px; }
    .scp-stat-desc { font-size:13px; color:#9CA3AF; margin-top:6px; line-height:1.5; }

    /* Occupancy bar */
    .scp-occ-wrap { background:#F8FAFD; border:1px solid #E5E7EB; border-radius:14px; padding:28px 28px 24px; margin-top:20px; }
    .scp-occ-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
    .scp-occ-title { font-size:14px; font-weight:600; color:#1A3A6C; }
    .scp-occ-pct { font-family:'Playfair Display',Georgia,serif; font-size:22px; font-weight:700; }
    .scp-occ-track { background:#EEF5FC; border-radius:8px; height:10px; overflow:hidden; }
    .scp-occ-fill  { height:100%; border-radius:8px; animation:scp-bar .9s ease both; }
    .scp-occ-legend { display:flex; gap:18px; margin-top:12px; }
    .scp-occ-leg-item { font-size:12px; display:flex; align-items:center; gap:6px; color:#6B7280; }
    .scp-occ-leg-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }

    /* Features */
    .scp-features-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:20px; margin-top:40px; }
    .scp-feature-card {
      background:#fff; border:1px solid #E5E7EB; border-radius:14px; padding:28px 24px;
      transition:transform .2s, box-shadow .2s;
      animation:scp-scalein .5s ease both;
    }
    .scp-feature-card:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(26,58,108,.08); }
    .scp-feat-icon { width:48px; height:48px; border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:18px; }
    .scp-feat-title { font-size:16px; font-weight:600; color:#1A3A6C; margin-bottom:8px; }
    .scp-feat-desc  { font-size:13px; color:#6B7280; line-height:1.7; }

    /* CTA banner */
    .scp-cta {
      background:#0F2544; margin:0 32px 72px; border-radius:20px; padding:56px 48px;
      display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:24px;
      position:relative; overflow:hidden;
    }
    .scp-cta::before {
      content:''; position:absolute; right:-60px; top:-60px;
      width:280px; height:280px; border-radius:50%;
      border:48px solid rgba(46,109,180,.12); pointer-events:none;
    }
    .scp-cta::after {
      content:''; position:absolute; left:-40px; bottom:-40px;
      width:180px; height:180px; border-radius:50%;
      border:32px solid rgba(46,109,180,.08); pointer-events:none;
    }
    .scp-cta-title { font-family:'Playfair Display',Georgia,serif; font-size:28px; font-weight:700; color:#fff; margin-bottom:8px; }
    .scp-cta-sub   { font-size:14px; color:#B3D4F0; line-height:1.6; max-width:400px; }

    /* Footer */
    .scp-footer {
      background:#0A1628; padding:40px 32px 32px;
      border-top:1px solid rgba(46,109,180,.15);
    }
    .scp-footer-inner { max-width:1160px; margin:0 auto; display:flex; flex-direction:column; align-items:center; gap:20px; }
    .scp-footer-brand { display:flex; align-items:center; gap:12px; }
    .scp-footer-hex { width:38px; height:38px; background:#1A3A6C; border-radius:8px; display:flex; align-items:center; justify-content:center; }
    .scp-footer-name { font-family:'Playfair Display',Georgia,serif; font-size:18px; font-weight:700; color:#fff; }
    .scp-footer-name span { color:#4A8FD4; }
    .scp-footer-links { display:flex; gap:28px; }
    .scp-footer-link { font-size:13px; color:#B3D4F0; text-decoration:none; transition:color .15s; cursor:pointer; }
    .scp-footer-link:hover { color:#ffffff; }
    .scp-footer-copy { font-size:12px; color:#4A8FD4; letter-spacing:.04em; }
    .scp-footer-divider { width:100%; height:1px; background:rgba(46,109,180,.15); }
  `;
  document.head.appendChild(s);
}

/* ── SVG Icons ── */
const IconParking = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4"/>
    <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
  </svg>
);
const IconFree = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);
const IconCar = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"/>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IconLive  = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
const IconMap   = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>;
const IconShield = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconZap   = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;

/* ── Hexagon logo SVG ── */
const HexLogo = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <polygon points="32,4 58,18 58,46 32,60 6,46 6,18"
      fill="#1A3A6C" stroke="#2E6DB4" strokeWidth="1.5"/>
    <polygon points="32,10 52,21 52,43 32,54 12,43 12,21"
      fill="none" stroke="rgba(74,143,212,.4)" strokeWidth="1"/>
    <text x="32" y="40" textAnchor="middle"
      fontFamily="Georgia,serif" fontWeight="bold" fontSize="24" fill="#ffffff">P</text>
  </svg>
);

/* ── Ticker content ── */
const TICKER_ITEMS = [
  "Smart City Parking", "Stationnement Intelligent", "Temps Réel IoT",
  "FabLab 2026", "Données en Direct", "Capacité Maximale",
  "Smart City Parking", "Stationnement Intelligent", "Temps Réel IoT",
  "FabLab 2026", "Données en Direct", "Capacité Maximale",
];

const FEATURES = [
  {
    icon: <IconZap size={22} color="#2E6DB4"/>,
    iconBg: "#EEF5FC", iconColor: "#2E6DB4",
    title: "Temps Réel",
    desc: "Données IoT mises à jour instantanément via WebSocket. Aucun rafraîchissement nécessaire.",
    delay: ".05s",
  },
  {
    icon: <IconMap size={22} color="#0E7C86"/>,
    iconBg: "rgba(14,124,134,.1)", iconColor: "#0E7C86",
    title: "Carte Interactive",
    desc: "Visualisez tous les parkings sur carte OpenStreetMap avec marqueurs colorés en direct.",
    delay: ".12s",
  },
  {
    icon: <IconShield size={22} color="#1A6B3A"/>,
    iconBg: "#DCFCE7", iconColor: "#1A6B3A",
    title: "Accès Sécurisé",
    desc: "Interface administrateur protégée avec authentification JWT et gestion des droits.",
    delay: ".19s",
  },
];

/* ── Main component ── */
function Home() {
  const [data, setData]       = useState({});
  const [loaded, setLoaded]   = useState(false);

  useEffect(() => {
    getAllPlaces().then((res) => {
      setData(res.data.data);
      setLoaded(true);
    });
  }, []);

let free = 0;
let occupied = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i].status === "free") {
    free++;
  } else if (data[i].status === "occupied") {
    occupied++;
  }
}
  const total    = free + occupied;
  const pct      = total > 0 ? Math.round((occupied / total) * 100) : 0;
  const pctColor = pct >= 90 ? "#DC2626" : pct >= 70 ? "#B45309" : "#1A6B3A";

  return (
    <div className="scp-home">

      {/* ════════════ HERO ════════════ */}
      <section className="scp-hero">
        <div className="scp-hero-grid" />
        <div className="scp-hero-glow" />

        {/* Live badge */}
        <div className="scp-hero-badge">
          <div className="scp-live-dot" />
          <IconLive />
          <span className="scp-badge-text">Système actif — données live</span>
        </div>

        {/* Floating hex logo */}
        <div className="scp-hero-icon">
          <HexLogo size={72} />
        </div>

        <h1>
          Trouvez votre place<br />
          <span>en un instant</span>
        </h1>

        <p className="scp-hero-sub">
          Système intelligent de stationnement urbain. Disponibilité en
          temps réel, géolocalisation et gestion IoT intégrée.
        </p>

        <div className="scp-hero-actions">
          <a href="/parking">
          <button className="scp-btn-primary">
            <IconParking size={16} color="#fff" /> Voir les parkings
          </button>
          </a>
          <a href="/Gps">
          <button className="scp-btn-outline">
            <IconMap /> Carte interactive
          </button></a>
        </div>

        {/* Live stat cards in hero */}
        <div className="scp-hero-stats">
          <div className="scp-hero-stat">
            <span className="scp-hero-stat-val" style={{ color: "#4A8FD4" }}>{total}</span>
            <span className="scp-hero-stat-lbl" style={{ color: "#B3D4F0" }}>Places totales</span>
          </div>
          <div className="scp-hero-stat">
            <span className="scp-hero-stat-val" style={{ color: "#4ADE80" }}>{free}</span>
            <span className="scp-hero-stat-lbl" style={{ color: "#B3D4F0" }}>Libres</span>
          </div>
          <div className="scp-hero-stat">
            <span className="scp-hero-stat-val" style={{ color: "#F87171" }}>{occupied}</span>
            <span className="scp-hero-stat-lbl" style={{ color: "#B3D4F0" }}>Occupées</span>
          </div>
        </div>
      </section>

      {/* ════════════ TICKER ════════════ */}
      <div className="scp-ticker-wrap">
        <div className="scp-ticker">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="scp-ticker-item">
              <span className="scp-ticker-sep">⬟</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* ════════════ STATS SECTION ════════════ */}
      <section className="scp-section">
        <p className="scp-section-label">Vue d'ensemble</p>
        <h2 className="scp-section-title">Disponibilité en temps réel</h2>
        <p className="scp-section-sub">
          Toutes les données sont synchronisées via capteurs IoT. Aucun délai, aucune estimation.
        </p>

        <div className="scp-stats-grid">
          {/* Total */}
          <div className="scp-stat-card blue" style={{ animationDelay: ".05s" }}>
            <div className="scp-stat-icon" style={{ background: "#EEF5FC" }}>
              <IconParking size={22} color="#2E6DB4"/>
            </div>
            <div className="scp-stat-num" style={{ color: "#2E6DB4" }}>{total}</div>
            <div className="scp-stat-lbl">Places totales</div>
            <div className="scp-stat-desc">Capacité globale de tous les parkings connectés</div>
          </div>

          {/* Free */}
          <div className="scp-stat-card green" style={{ animationDelay: ".12s" }}>
            <div className="scp-stat-icon" style={{ background: "#DCFCE7" }}>
              <IconFree size={22} color="#1A6B3A"/>
            </div>
            <div className="scp-stat-num" style={{ color: "#1A6B3A" }}>{free}</div>
            <div className="scp-stat-lbl">Places libres</div>
            <div className="scp-stat-desc">Disponibles maintenant, accès immédiat possible</div>
          </div>

          {/* Occupied */}
          <div className="scp-stat-card" style={{ animationDelay: ".19s" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"#DC2626", borderRadius:"14px 14px 0 0" }} />
            <div className="scp-stat-icon" style={{ background: "#FEE2E2" }}>
              <IconCar size={22} color="#DC2626"/>
            </div>
            <div className="scp-stat-num" style={{ color: "#DC2626" }}>{occupied}</div>
            <div className="scp-stat-lbl">Places occupées</div>
            <div className="scp-stat-desc">Véhicules actuellement stationnés</div>
          </div>
        </div>

        {/* Occupancy bar */}
        <div className="scp-occ-wrap" style={{ animationDelay: ".26s" }}>
          <div className="scp-occ-head">
            <span className="scp-occ-title">Taux d'occupation global</span>
            <span className="scp-occ-pct" style={{ color: pctColor }}>{pct}%</span>
          </div>
          <div className="scp-occ-track">
            <div className="scp-occ-fill"
              style={{ width: `${pct}%`, background: pctColor, "--w": `${pct}%` }} />
          </div>
          <div className="scp-occ-legend">
            <div className="scp-occ-leg-item">
              <div className="scp-occ-leg-dot" style={{ background: "#1A6B3A" }}/> {free} libres
            </div>
            <div className="scp-occ-leg-item">
              <div className="scp-occ-leg-dot" style={{ background: "#DC2626" }}/> {occupied} occupées
            </div>
            <div className="scp-occ-leg-item">
              <div className="scp-occ-leg-dot" style={{ background: "#9CA3AF" }}/> {total} total
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ FEATURES ════════════ */}
      <section className="scp-section" style={{ paddingTop: 0 }}>
        <p className="scp-section-label">Fonctionnalités</p>
        <h2 className="scp-section-title">Conçu pour la ville intelligente</h2>

        <div className="scp-features-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="scp-feature-card" style={{ animationDelay: f.delay }}>
              <div className="scp-feat-icon" style={{ background: f.iconBg }}>
                {f.icon}
              </div>
              <div className="scp-feat-title">{f.title}</div>
              <div className="scp-feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════ CTA BANNER ════════════ */}
      <div className="scp-cta">
        <div style={{ position: "relative", zIndex: 1 }}>
          <p className="scp-cta-title">Prêt à gérer votre parking ?</p>
          <p className="scp-cta-sub">
            Accédez au tableau de bord administrateur pour superviser
            toutes les places en temps réel.
          </p>
        </div>
        <a href="http://localhost:3000/">
        <button className="scp-btn-primary" style={{ position: "relative", zIndex: 1, flexShrink: 0 }}>
          Accéder au Dashboard <IconArrow />
        </button>
        </a>
      </div>

      {/* ════════════ FOOTER ════════════ */}
      <footer className="scp-footer">
        <div className="scp-footer-inner">
          <div className="scp-footer-brand">
            <div className="scp-footer-hex">
              <svg width="18" height="18" viewBox="0 0 36 36" fill="none">
                <polygon points="18,2 33,10.5 33,25.5 18,34 3,25.5 3,10.5"
                  fill="none" stroke="white" strokeWidth="2"/>
                <text x="18" y="24" textAnchor="middle"
                  fontFamily="Arial" fontWeight="bold" fontSize="14" fill="white">P</text>
              </svg>
            </div>
            <span className="scp-footer-name">
              <span>Smart</span>City Parking
            </span>
          </div>

          <div className="scp-footer-links">
            {["Dashboard","Parkings","Carte","Paramètres"].map(l => (
              <span key={l} className="scp-footer-link">{l}</span>
            ))}
          </div>

          <div className="scp-footer-divider" />

          <p className="scp-footer-copy">
            © 2026 SmartCity Parking · FabLab · Ilias Amallah & Abdelkarim El Ali
          </p>
        </div>
      </footer>

    </div>
  );
}

export default Home;