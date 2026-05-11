import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState, useRef } from "react";
import "leaflet/dist/leaflet.css";
import echo from "../echo";
import { getParkingStatus } from "../API/parkApi";
import { getAllPlaces } from "../API/parkPlaceApi"; // ← add this import

const parseLocation = (location) => {
  if (!location) return [0, 0];
  const match = location.match(/POINT\(([-0-9.]+)\s([-0-9.]+)\)/);
  if (!match) return [0, 0];
  return [parseFloat(match[1]), parseFloat(match[2])];
};

/* ── Fix default Leaflet icon ── */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl:       require("leaflet/dist/images/marker-icon.png"),
  shadowUrl:     require("leaflet/dist/images/marker-shadow.png"),
});

/* ── Inject styles once ── */
if (typeof document !== "undefined" && !document.getElementById("scp-map-styles")) {
  const s = document.createElement("style");
  s.id = "scp-map-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700&display=swap');

    @keyframes scp-fadein  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
    @keyframes scp-scalein { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
    @keyframes scp-pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.82)} }
    @keyframes scp-pophide { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes scp-bar     { from{width:0} }

    .scp-marker {
      width: 44px; height: 44px;
      border-radius: 50% 50% 50% 6px;
      transform: rotate(-45deg);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 14px rgba(0,0,0,.25);
      border: 2.5px solid rgba(255,255,255,.85);
      transition: transform .15s, box-shadow .15s;
      cursor: pointer;
      font-family: 'DM Sans', Arial, sans-serif;
    }
    .scp-marker:hover { box-shadow: 0 6px 20px rgba(0,0,0,.35); }
    .scp-marker.selected {
      border: 3px solid #0F2544;
      box-shadow: 0 0 0 4px rgba(46,109,180,.35), 0 6px 20px rgba(0,0,0,.3);
    }
    .scp-marker-inner {
      transform: rotate(45deg);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 1px;
    }
    .scp-marker-p  { font-size:13px; font-weight:700; color:#fff; line-height:1; }
    .scp-marker-lbl{ font-size:8px; font-weight:600; color:rgba(255,255,255,.85); line-height:1; }

    .leaflet-popup-content-wrapper {
      border-radius: 12px !important;
      padding: 0 !important;
      box-shadow: 0 8px 32px rgba(10,22,40,.18) !important;
      border: 1px solid #E5E7EB !important;
      overflow: hidden;
      min-width: 220px;
    }
    .leaflet-popup-content { margin: 0 !important; }
    .leaflet-popup-tip { background: #fff !important; }
    .leaflet-popup-close-button { color: #6B7280 !important; font-size: 16px !important; top:8px !important; right:10px !important; }

    .scp-map-leaflet { height: 100%; width: 100%; border-radius: 0; }
    .scp-map-leaflet .leaflet-tile { filter: saturate(.85) brightness(1.02); }

    .scp-park-row { transition: background .15s; cursor: pointer; }
    .scp-park-row:hover { background: #EEF5FC !important; }
    .scp-park-row.active { background: #EEF5FC !important; border-left: 3px solid #2E6DB4 !important; }

    .scp-detail-row:nth-child(odd) td, .scp-detail-row:nth-child(odd) th { background: #F8FAFD; }

    .scp-sidebar::-webkit-scrollbar { width: 4px; }
    .scp-sidebar::-webkit-scrollbar-track { background: transparent; }
    .scp-sidebar::-webkit-scrollbar-thumb { background: #D6E8F8; border-radius: 4px; }
  `;
  document.head.appendChild(s);
}

/* ── Helpers ── */
const getColor = (place) => {
  const free = (place.capacity - place.occupied) / place.capacity;
  if (free > 0.5) return "#1A6B3A";
  if (free > 0.2) return "#B45309";
  return "#DC2626";
};

const getStatus = (place) => {
  const free = place.capacity - place.occupied;
  if (free === 0) return { label: "COMPLET",        bg: "#FEE2E2", color: "#DC2626" };
  if (free / place.capacity < 0.2) return { label: "PRESQUE COMPLET", bg: "#FEF3C7", color: "#B45309" };
  return { label: "LIBRE", bg: "#DCFCE7", color: "#1A6B3A" };
};

const createCustomIcon = (place, isSelected) => {
  const color = getColor(place);
  const free  = place.capacity - place.occupied;
  return L.divIcon({
    html: `
      <div class="scp-marker ${isSelected ? "selected" : ""}" style="background:${color}">
        <div class="scp-marker-inner">
          <span class="scp-marker-p">P</span>
          <span class="scp-marker-lbl">${free}/${place.capacity}</span>
        </div>
      </div>`,
    className: "",
    iconSize:   [44, 44],
    iconAnchor: [22, 44],
    popupAnchor:[0, -44],
  });
};

/* ── SVG Icons ── */
const IconPin    = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconCar    = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>;
const IconMoney  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>;
const IconClose  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconLive   = () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;

/* ── Popup card ── */
function PopupCard({ place }) {
  const st   = getStatus(place);
  const free = place.capacity - place.occupied;
  const pct  = Math.round((place.occupied / place.capacity) * 100);
  const barColor = getColor(place);
  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", animation:"scp-pophide .2s ease" }}>
      <div style={{ background:"#0F2544", padding:"12px 16px 10px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
          <div style={{ width:28,height:28,background:"#1A3A6C",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>
          </div>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:14, fontWeight:700, color:"#ffffff", lineHeight:1.2 }}>{place.name}</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:5, color:"#B3D4F0", fontSize:11 }}>
          <IconPin /> {place.street}, {place.city}
        </div>
      </div>
      <div style={{ padding:"12px 16px 14px", background:"#fff" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
          <span style={{ fontSize:11, color:"#6B7280", fontWeight:600, textTransform:"uppercase", letterSpacing:".05em" }}>Occupation</span>
          <span style={{ fontSize:12, fontWeight:700, color: barColor }}>{pct}%</span>
        </div>
        <div style={{ background:"#EEF5FC", borderRadius:6, height:7, overflow:"hidden", marginBottom:12 }}>
          <div style={{ height:"100%", width:`${pct}%`, background:barColor, borderRadius:6, animation:"scp-bar .7s ease" }} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:6, marginBottom:12 }}>
          {[
            { label:"Libres",   val: free,           color:"#1A6B3A", bg:"#DCFCE7" },
            { label:"Occupées", val: place.occupied, color:"#DC2626", bg:"#FEE2E2" },
            { label:"DH/h",     val: place.tarif,    color:"#1E4D8C", bg:"#EEF5FC" },
          ].map(c => (
            <div key={c.label} style={{ background:c.bg, borderRadius:8, padding:"7px 4px", textAlign:"center" }}>
              <div style={{ fontSize:15, fontWeight:700, color:c.color, fontFamily:"'Playfair Display',Georgia,serif", lineHeight:1 }}>{c.val}</div>
              <div style={{ fontSize:9, color:c.color, fontWeight:600, textTransform:"uppercase", letterSpacing:".04em", marginTop:2 }}>{c.label}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center" }}>
          <span style={{ background:st.bg, color:st.color, fontSize:10, fontWeight:700, padding:"4px 14px", borderRadius:20, letterSpacing:".07em", textTransform:"uppercase" }}>
            {st.label}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Sidebar park row ── */
function ParkRow({ place, isSelected, onClick }) {
  const st   = getStatus(place);
  const free = place.capacity - place.occupied;
  const pct  = Math.round((place.occupied / place.capacity) * 100);
  const barColor = getColor(place);
  return (
    <div
      className={`scp-park-row ${isSelected ? "active" : ""}`}
      onClick={onClick}
      style={{
        padding:"14px 16px",
        borderBottom:"1px solid #EEF5FC",
        borderLeft: isSelected ? "3px solid #2E6DB4" : "3px solid transparent",
        animation:"scp-fadein .4s ease both",
      }}
    >
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
        <span style={{ fontSize:14, fontWeight:600, color:"#1A3A6C", fontFamily:"'DM Sans',Arial,sans-serif" }}>{place.name}</span>
        <span style={{ background:st.bg, color:st.color, fontSize:10, fontWeight:700, padding:"2px 9px", borderRadius:20, letterSpacing:".05em", whiteSpace:"nowrap" }}>
          {st.label}
        </span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:5, color:"#9CA3AF", fontSize:12, marginBottom:8 }}>
        <IconPin /> {place.street}, {place.city}
      </div>
      <div style={{ background:"#EEF5FC", borderRadius:4, height:5, overflow:"hidden", marginBottom:6 }}>
        <div style={{ height:"100%", width:`${pct}%`, background:barColor, borderRadius:4, animation:"scp-bar .6s ease" }} />
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#6B7280" }}>
        <span style={{ color:barColor, fontWeight:600 }}>{free} libres</span>
        <span>{pct}% occupé · {place.tarif} DH/h</span>
      </div>
    </div>
  );
}

/* ── Detail panel ── */
function DetailPanel({ place, onClose }) {
  const st   = getStatus(place);
  const free = place.capacity - place.occupied;
  const pct  = Math.round((place.occupied / place.capacity) * 100);
  const barColor = getColor(place);

  const rows = [
    { label:"Adresse",   value:`${place.street}, ${place.city}, ${place.country}` },
    { label:"Capacité",  value:`${place.capacity} places` },
    { label:"Tarif",     value:`${place.tarif} DH/h` },
  ];

  return (
    <div style={{ background:"#fff", borderRadius:12, border:"1px solid #E5E7EB", overflow:"hidden", animation:"scp-scalein .3s ease" }}>
      <div style={{ background:"#0F2544", padding:"18px 20px 16px" }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
              <div style={{ width:36, height:36, background:"#1A3A6C", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>
              </div>
              <div>
                <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:17, fontWeight:700, color:"#fff", margin:0, lineHeight:1.2 }}>{place.name}</p>
                <p style={{ fontSize:11, color:"#B3D4F0", margin:0, marginTop:2, display:"flex", alignItems:"center", gap:5 }}>
                  <IconPin />{place.city}, {place.country}
                </p>
              </div>
            </div>
          </div>
          <button onClick={onClose}
            style={{ background:"rgba(255,255,255,.1)", border:"none", borderRadius:6, padding:6, cursor:"pointer", color:"#B3D4F0", display:"flex" }}>
            <IconClose />
          </button>
        </div>
        <div style={{ marginTop:10 }}>
          <span style={{ background:st.bg, color:st.color, fontSize:10, fontWeight:700, padding:"3px 12px", borderRadius:20, letterSpacing:".07em" }}>
            ● {st.label}
          </span>
        </div>
      </div>

      <div style={{ padding:"16px 20px 14px", borderBottom:"1px solid #EEF5FC" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <span style={{ fontSize:12, fontWeight:600, color:"#6B7280", textTransform:"uppercase", letterSpacing:".05em" }}>Taux d'occupation</span>
          <span style={{ fontSize:18, fontWeight:700, color:barColor, fontFamily:"'Playfair Display',Georgia,serif" }}>{pct}%</span>
        </div>
        <div style={{ background:"#EEF5FC", borderRadius:6, height:8, overflow:"hidden", marginBottom:10 }}>
          <div style={{ height:"100%", width:`${pct}%`, background:barColor, borderRadius:6, animation:"scp-bar .8s ease" }} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
          {[
            { icon:<IconCar />,   label:"Occupées", val:place.occupied, color:"#DC2626", bg:"#FEE2E2" },
            { icon:<IconPin />,   label:"Libres",   val:free,           color:"#1A6B3A", bg:"#DCFCE7" },
            { icon:<IconMoney />, label:"DH/h",     val:place.tarif,    color:"#1E4D8C", bg:"#EEF5FC" },
          ].map(c => (
            <div key={c.label} style={{ background:c.bg, borderRadius:8, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ color:c.color, display:"flex", justifyContent:"center", marginBottom:4 }}>{c.icon}</div>
              <div style={{ fontSize:20, fontWeight:700, color:c.color, fontFamily:"'Playfair Display',Georgia,serif", lineHeight:1 }}>{c.val}</div>
              <div style={{ fontSize:10, color:c.color, fontWeight:600, textTransform:"uppercase", letterSpacing:".04em", marginTop:3 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"0 0 4px" }}>
        {rows.map((r, i) => (
          <div key={r.label} className="scp-detail-row"
            style={{ display:"flex", padding:"9px 20px", borderBottom: i < rows.length-1 ? "1px solid #F3F4F6" : "none" }}>
            <span style={{ width:90, fontSize:11, fontWeight:700, color:"#1E4D8C", textTransform:"uppercase", letterSpacing:".04em", flexShrink:0 }}>{r.label}</span>
            <span style={{ fontSize:13, color: r.mono ? "#374151" : "#6B7280", fontFamily: r.mono ? "Courier New,monospace" : "inherit" }}>{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Legend ── */
function Legend() {
  return (
    <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:10, padding:"10px 14px", display:"flex", gap:14, flexWrap:"wrap" }}>
      {[
        { color:"#1A6B3A", label:"Libre (>50%)" },
        { color:"#B45309", label:"Presque complet" },
        { color:"#DC2626", label:"Complet / Critique" },
      ].map(l => (
        <div key={l.label} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"#6B7280", fontWeight:500 }}>
          <div style={{ width:10, height:10, borderRadius:"50%", background:l.color, flexShrink:0 }} />
          {l.label}
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
export default function ParkingMap() {
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const channelsRef = useRef([]);

  // ── ONLY CHANGED BLOCK: fetch both APIs and compute occupied count ──
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [parkingsRes, spotsRes] = await Promise.all([
          getParkingStatus(),
          getAllPlaces(),
        ]);

        const parkings = parkingsRes.data.data;
        const spots    = spotsRes.data.data;

        // count occupied spots per parking_id
        const occupiedMap = {};
        spots.forEach((spot) => {
          if (!occupiedMap[spot.parking_id]) occupiedMap[spot.parking_id] = 0;
          if (spot.status === "occupied") occupiedMap[spot.parking_id]++;
        });

        // merge occupied count into each parking
        const merged = parkings.map((p) => ({
          ...p,
          occupied: occupiedMap[p.id] ?? 0,
        }));

        setPlaces(merged);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);
  // ── END CHANGED BLOCK ──

  /* Realtime Echo (unchanged) */
  useEffect(() => {
    if (!places.length) return;

    channelsRef.current.forEach((ch) => echo.leave(ch));
    channelsRef.current = [];

    places.forEach((place) => {
      const channelName = `parking.place.${place.id}`;
      channelsRef.current.push(channelName);

      echo.channel(channelName)
        .listen("App\\Events\\ParkingPlaceUpdated", (e) => {
          const updated = e.place;
          setPlaces((prev) =>
            prev.map((p) => (p.id === updated.id ? updated : p))
          );
        });
    });

    return () => {
      channelsRef.current.forEach((ch) => echo.leave(ch));
    };
  }, []);

  const totalFree = places.reduce((a, p) => a + (p.capacity - p.occupied), 0);
  const totalCap  = places.reduce((a, p) => a + p.capacity, 0);

  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", background:"#F3F4F6", minHeight:"100vh", padding:28, boxSizing:"border-box" }}>

      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20, flexWrap:"wrap", gap:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:44, height:44, background:"#1A3A6C", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
              <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
            </svg>
          </div>
          <div>
            <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, fontWeight:700, color:"#1A3A6C", margin:0 }}>
              Carte des Parkings
            </h1>
            <p style={{ fontSize:12, color:"#6B7280", margin:"2px 0 0" }}>
              {places.length} parkings · {totalFree} places libres sur {totalCap}
            </p>
          </div>
        </div>

        <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(14,124,134,.1)", border:"1px solid rgba(14,124,134,.35)", borderRadius:20, padding:"6px 14px", color:"#0E7C86" }}>
          <div style={{ width:7, height:7, background:"#0E7C86", borderRadius:"50%", animation:"scp-pulse 1.5s ease-in-out infinite" }} />
          <IconLive />
          <span style={{ fontSize:11, fontWeight:700 }}>LIVE</span>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:16, marginBottom:16 }}>
        <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:12, overflow:"hidden", height:500 }}>
          <MapContainer center={[33.5731, -7.5898]} zoom={13} style={{ height:"100%", width:"100%" }}>
            <TileLayer
              attribution="&copy; OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {places.map((place) => (
              <Marker
                key={place.id}
                position={parseLocation(place.location)}
                icon={createCustomIcon(place, selectedPlace?.id === place.id)}
                eventHandlers={{ click: () => setSelectedPlace(place) }}
              >
                <Popup><PopupCard place={place} /></Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="scp-sidebar" style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:12, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"14px 16px", borderBottom:"1px solid #EEF5FC", background:"#F8FAFD" }}>
            <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:14, fontWeight:700, color:"#1A3A6C", margin:0 }}>
              Liste des parkings
            </p>
          </div>
          <div style={{ overflowY:"auto", flex:1 }}>
            {places.map(p => (
              <ParkRow
                key={p.id}
                place={p}
                isSelected={selectedPlace?.id === p.id}
                onClick={() => setSelectedPlace(p)}
              />
            ))}
          </div>
        </div>
      </div>

      <Legend />

      {selectedPlace && (
        <div style={{ marginTop:16 }}>
          <DetailPanel place={selectedPlace} onClose={() => setSelectedPlace(null)} />
        </div>
      )}

    </div>
  );
}