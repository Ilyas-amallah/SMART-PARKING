import { useEffect, useState } from "react";
import { getAllPlaces } from "../API/parkPlaceApi";
import echo from "../echo";

/* ─── Keyframe animations injected once ─── */
if (typeof document !== "undefined" && !document.getElementById("scp-dash-styles")) {
  const s = document.createElement("style");
  s.id = "scp-dash-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

    @keyframes scp-fadein {
      from { opacity: 0; transform: translateY(18px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes scp-pulse {
      0%,100% { opacity:1; transform:scale(1); }
      50%      { opacity:.5; transform:scale(.85); }
    }
    @keyframes scp-spin {
      to { transform: rotate(360deg); }
    }
    @keyframes scp-bar {
      from { width: 0; }
    }
    @keyframes scp-countup {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .scp-card { animation: scp-fadein .5s ease both; }
    .scp-card:nth-child(1) { animation-delay: .05s; }
    .scp-card:nth-child(2) { animation-delay: .12s; }
    .scp-card:nth-child(3) { animation-delay: .19s; }
    .scp-row  { animation: scp-fadein .5s ease both; }
    .scp-row:nth-child(1) { animation-delay: .28s; }
    .scp-row:nth-child(2) { animation-delay: .34s; }
    .scp-row:nth-child(3) { animation-delay: .40s; }
    .scp-row:nth-child(4) { animation-delay: .46s; }
    .scp-row:nth-child(5) { animation-delay: .52s; }

    .scp-place-row:hover { background: #EEF5FC !important; }
    .scp-stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(26,58,108,.10) !important; }
    .scp-stat-card { transition: transform .2s, box-shadow .2s; }
  `;
  document.head.appendChild(s);
}

/* ─── SVG icons ─── */
const IconParking = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4"/>
    <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
  </svg>
);
const IconFree = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);
const IconOccupied = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"/>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IconLive = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

/* ─── Status badge ─── */
function StatusBadge({ status }) {
  const cfg = {
    free:     { bg: "#DCFCE7", color: "#1A6B3A", label: "Libre" },
    occupied: { bg: "#FEE2E2", color: "#DC2626", label: "Occupé" },
  };
  const c = cfg[status] || { bg: "#F3F4F6", color: "#6B7280", label: status };
  return (
    <span style={{
      background: c.bg, color: c.color,
      fontSize: 11, fontWeight: "bold",
      padding: "3px 10px", borderRadius: 20,
      letterSpacing: ".04em", textTransform: "uppercase",
    }}>{c.label}</span>
  );
}

/* ─── Occupancy bar ─── */
function OccupancyBar({ pct }) {
  const color = pct >= 90 ? "#DC2626" : pct >= 70 ? "#B45309" : "#1A6B3A";
  return (
    <div style={{ background: "#EEF5FC", borderRadius: 6, height: 6, width: "100%", overflow: "hidden" }}>
      <div style={{
        height: "100%", borderRadius: 6,
        width: `${pct}%`, background: color,
        animation: "scp-bar .8s ease both",
      }} />
    </div>
  );
}

/* ─── Main Dashboard ─── */
function Dashboard() {
  const [places, setPlaces] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await getAllPlaces();
        const data = res.data.data;
        setPlaces(data);
        setLastUpdate(new Date());

        data.forEach((place) => {
          echo.channel(`parking.place.${place.id}`)
            .listen("ParkingPlaceUpdated", (e) => {
              setPlaces((prev) =>
                prev.map((p) => (p.id === e.place.id ? e.place : p))
              );
              setLastUpdate(new Date());
            });
        });
      } catch (err) {
        console.log(err);
      }
    };
    fetchPlaces();
    return () => {
      places.forEach((place) => echo.leave(`parking.place.${place.id}`));
    };
  }, []);

  const free     = places.filter((p) => p.status === "free").length;
  const occupied = places.filter((p) => p.status === "occupied").length;
  const total    = places.length;
  const occupancyPct = total > 0 ? Math.round((occupied / total) * 100) : 0;

  const stats = [
    {
      label: "Total Places",
      value: total,
      icon: <IconParking />,
      iconBg: "#DBEAFE",
      iconColor: "#1E4D8C",
      accent: "#2E6DB4",
      lightBg: "#EEF5FC",
    },
    {
      label: "Places Libres",
      value: free,
      icon: <IconFree />,
      iconBg: "#DCFCE7",
      iconColor: "#1A6B3A",
      accent: "#1A6B3A",
      lightBg: "#F0FDF4",
    },
    {
      label: "Places Occupées",
      value: occupied,
      icon: <IconOccupied />,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      accent: "#DC2626",
      lightBg: "#FFF5F5",
    },
  ];

  return (
    <div style={css.page}>

      {/* ── Header ── */}
      <div style={css.header}>
        <div>
          <div style={css.headerTop}>
            <div style={css.hexBadge}>
              <svg width="18" height="18" viewBox="0 0 36 36" fill="none">
                <polygon points="18,2 33,10.5 33,25.5 18,34 3,25.5 3,10.5"
                  fill="none" stroke="white" strokeWidth="2"/>
                <text x="18" y="24" textAnchor="middle"
                  fontFamily="Arial" fontWeight="bold" fontSize="15" fill="white">P</text>
              </svg>
            </div>
            <div>
              <h1 style={css.title}>Tableau de Bord</h1>
              <p style={css.subtitle}>SmartCity Parking — Vue d'ensemble en temps réel</p>
            </div>
          </div>
        </div>

        <div style={css.livePill}>
          <div style={css.liveDot} />
          <IconLive />
          <span style={css.liveText}>LIVE</span>
          {lastUpdate && (
            <span style={css.liveTime}>
              {lastUpdate.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
          )}
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div style={css.statsGrid}>
        {stats.map((s) => (
          <div key={s.label} className="scp-card scp-stat-card" style={{ ...css.statCard, background: s.lightBg }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ ...css.statIcon, background: s.iconBg, color: s.iconColor }}>
                {s.icon}
              </div>
              <div style={{ ...css.statAccentBar, background: s.accent }} />
            </div>
            <div style={{ ...css.statValue, color: s.accent }}>{s.value}</div>
            <div style={css.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Occupancy summary ── */}
      <div style={css.occupancyCard} className="scp-card">
        <div style={css.occupancyHeader}>
          <span style={css.sectionTitle}>Taux d'occupation global</span>
          <span style={{
            ...css.pctBadge,
            background: occupancyPct >= 90 ? "#FEE2E2" : occupancyPct >= 70 ? "#FEF3C7" : "#DCFCE7",
            color:      occupancyPct >= 90 ? "#DC2626" : occupancyPct >= 70 ? "#B45309" : "#1A6B3A",
          }}>
            {occupancyPct}%
          </span>
        </div>
        <OccupancyBar pct={occupancyPct} />
        <div style={css.occupancyLegend}>
          <span style={{ color: "#1A6B3A", fontSize: 12 }}>● {free} libres</span>
          <span style={{ color: "#DC2626", fontSize: 12 }}>● {occupied} occupées</span>
          <span style={{ color: "#6B7280", fontSize: 12 }}>/ {total} total</span>
        </div>
      </div>

      {/* ── Places table ── */}
      <div style={css.tableCard} className="scp-card">
        <div style={css.tableHeader}>
          <span style={css.sectionTitle}>Liste des Places</span>
          <span style={css.tableCount}>{total} places</span>
        </div>

        {places.length === 0 ? (
          <div style={css.empty}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B3D4F0" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span style={{ color: "#9CA3AF", fontSize: 13, marginTop: 8 }}>Chargement des places…</span>
          </div>
        ) : (
          <div style={css.tableWrap}>
            {/* thead */}
            <div style={css.thead}>
              <span style={{ width: 60 }}>ID</span>
              <span style={{ flex: 1 }}>Référence</span>
              <span style={{ width: 120, textAlign: "center" }}>Statut</span>
              <span style={{ width: 160 }}>Occupation</span>
            </div>

            {/* rows */}
            {places.map((place, i) => (
              <div
                key={place.id}
                className="scp-row scp-place-row"
                style={{
                  ...css.trow,
                  animationDelay: `${0.28 + i * 0.04}s`,
                  borderBottom: i < places.length - 1 ? "1px solid #EEF5FC" : "none",
                }}
              >
                <span style={{ width: 60, fontFamily: "Courier New, monospace", fontSize: 12, color: "#6B7280" }}>
                  #{String(place.id).padStart(3, "0")}
                </span>
                <span style={{ flex: 1, fontWeight: 500, color: "#1A3A6C", fontSize: 14 }}>
                  {place.name || `Place P-${String(place.id).padStart(2, "0")}`}
                </span>
                <span style={{ width: 120, textAlign: "center" }}>
                  <StatusBadge status={place.status} />
                </span>
                <span style={{ width: 160 }}>
                  <OccupancyBar pct={place.status === "occupied" ? 100 : 0} />
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <div style={css.footer}>
        <div style={css.footerDot} />
        FabLab SmartCityParking v1.0 — Données IoT en temps réel
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STYLES — SmartCityParking Charte Graphique v1.0
   Navy:    #0F2544   Blue:   #2E6DB4
   Dark:    #1A3A6C   Teal:   #0E7C86
   Success: #1A6B3A   Danger: #DC2626
   Warning: #B45309
───────────────────────────────────────────── */
const css = {
  page: {
    minHeight: "100vh",
    background: "#F3F4F6",
    fontFamily: "'DM Sans', Arial, sans-serif",
    padding: "32px",
    boxSizing: "border-box",
  },

  /* Header */
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
    flexWrap: "wrap",
    gap: 12,
  },
  headerTop: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  hexBadge: {
    width: 44, height: 44,
    background: "#1A3A6C",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  title: {
    fontFamily: "Georgia, serif",
    fontSize: 22,
    fontWeight: "bold",
    color: "#1A3A6C",
    margin: 0,
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    margin: "3px 0 0",
    letterSpacing: ".01em",
  },

  /* LIVE pill */
  livePill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "rgba(14,124,134,0.1)",
    border: "1px solid rgba(14,124,134,0.35)",
    borderRadius: 20,
    padding: "6px 14px",
    color: "#0E7C86",
  },
  liveDot: {
    width: 7, height: 7,
    background: "#0E7C86",
    borderRadius: "50%",
    animation: "scp-pulse 1.5s ease-in-out infinite",
  },
  liveText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#0E7C86",
    letterSpacing: ".06em",
  },
  liveTime: {
    fontSize: 11,
    color: "#6B7280",
    fontFamily: "Courier New, monospace",
    marginLeft: 4,
  },

  /* Stat cards */
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
    marginBottom: 20,
  },
  statCard: {
    background: "#EEF5FC",
    border: "1px solid #D6E8F8",
    borderRadius: 12,
    padding: "20px 20px 18px",
    cursor: "default",
  },
  statIcon: {
    width: 44, height: 44,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  statAccentBar: {
    width: 3,
    height: 32,
    borderRadius: 4,
    opacity: .35,
  },
  statValue: {
    fontFamily: "Georgia, serif",
    fontSize: 34,
    fontWeight: "bold",
    lineHeight: 1,
    margin: "14px 0 6px",
    animation: "scp-countup .4s ease both",
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: ".05em",
  },

  /* Occupancy bar card */
  occupancyCard: {
    background: "#ffffff",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    padding: "20px 24px",
    marginBottom: 20,
  },
  occupancyHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  pctBadge: {
    fontSize: 12,
    fontWeight: "bold",
    padding: "3px 12px",
    borderRadius: 20,
    letterSpacing: ".03em",
  },
  occupancyLegend: {
    display: "flex",
    gap: 16,
    marginTop: 10,
  },

  /* Table card */
  tableCard: {
    background: "#ffffff",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 24,
  },
  tableHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 24px 14px",
    borderBottom: "1px solid #EEF5FC",
  },
  sectionTitle: {
    fontFamily: "Georgia, serif",
    fontSize: 15,
    fontWeight: "bold",
    color: "#1A3A6C",
  },
  tableCount: {
    fontSize: 12,
    color: "#6B7280",
    background: "#F3F4F6",
    padding: "3px 10px",
    borderRadius: 20,
  },
  tableWrap: {
    width: "100%",
  },
  thead: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 24px",
    background: "#F8FAFD",
    borderBottom: "1px solid #EEF5FC",
    fontSize: 11,
    fontWeight: "bold",
    color: "#1E4D8C",
    textTransform: "uppercase",
    letterSpacing: ".05em",
  },
  trow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "13px 24px",
    transition: "background .15s",
    cursor: "default",
  },

  /* Empty state */
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 24px",
  },

  /* Footer */
  footer: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 11,
    color: "#9CA3AF",
    justifyContent: "center",
    paddingTop: 8,
  },
  footerDot: {
    width: 6, height: 6,
    background: "#2E6DB4",
    borderRadius: "50%",
    opacity: .5,
  },
};

export default Dashboard;