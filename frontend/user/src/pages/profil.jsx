import { useState, useEffect } from "react";
import api from "../API/axios";

if (typeof document !== "undefined" && !document.getElementById("pp-styles")) {
  const s = document.createElement("style");
  s.id = "pp-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700;800&family=DM+Mono:wght@400;500&display=swap');

    .pp-wrap *, .pp-wrap *::before, .pp-wrap *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .pp-wrap {
      --navy:    #0A1628;
      --dark:    #0F2544;
      --blue7:   #1A3A6C;
      --blue6:   #1E4D8C;
      --blue5:   #2E6DB4;
      --blue4:   #4A8FD4;
      --blue2:   #B3D4F0;
      --blue1:   #D6E8F8;
      --blue0:   #EEF5FC;
      --teal:    #0E7C86;
      --teal-l:  #5BC8D0;
      --success: #1A6B3A;
      --danger:  #DC2626;
      --amber:   #B45309;
      --muted:   #6B7280;
      --neutral: #111827;
      --border:  #E5EAF0;
      --surface: #FFFFFF;
      --bg:      #F3F4F6;

      font-family: 'DM Sans', Arial, sans-serif;
      background: var(--bg);
      color: var(--neutral);
      min-height: 100vh;
      padding: 32px 24px;
    }

    .pp-inner { max-width: 1020px; margin: 0 auto; }

    .pp-topbar {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 32px; animation: pp-up .5s ease both;
    }
    .pp-topbar-left { display: flex; align-items: center; gap: 10px; }
    .pp-topbar-name { font-family: 'Playfair Display', Georgia, serif; font-size: 16px; font-weight: 700; color: var(--navy); }
    .pp-topbar-name span { color: var(--blue4); }
    .pp-topbar-date { font-family: 'DM Mono', monospace; font-size: 12px; color: var(--muted); }

    .pp-hero {
      background: var(--dark); border-radius: 16px; padding: 32px 32px 28px;
      margin-bottom: 16px; display: flex; align-items: center; gap: 24px;
      position: relative; overflow: hidden; animation: pp-up .5s .05s ease both;
    }
    .pp-hero::before {
      content: ''; position: absolute; inset: 0;
      background-image: linear-gradient(rgba(46,109,180,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(46,109,180,.07) 1px, transparent 1px);
      background-size: 40px 40px; pointer-events: none;
    }
    .pp-hero::after {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(90deg, transparent, var(--blue5), var(--blue4), transparent);
    }
    .pp-hero-glow {
      position: absolute; top: -60px; right: -60px; width: 280px; height: 280px; border-radius: 50%;
      background: radial-gradient(circle, rgba(46,109,180,.18) 0%, transparent 70%); pointer-events: none;
    }
    .pp-avatar {
      width: 84px; height: 84px; border-radius: 20px;
      background: linear-gradient(135deg, var(--blue5), var(--blue7));
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 800; color: #fff;
      flex-shrink: 0; position: relative; z-index: 1;
      box-shadow: 0 0 0 3px rgba(46,109,180,.3), 0 8px 24px rgba(10,22,40,.3);
    }
    .pp-hero-info { flex: 1; position: relative; z-index: 1; }
    .pp-fullname  { font-family: 'Playfair Display', Georgia, serif; font-size: 24px; font-weight: 800; color: #fff; letter-spacing: -.4px; margin-bottom: 4px; line-height: 1.1; }
    .pp-username  { font-family: 'DM Mono', monospace; font-size: 13px; color: var(--blue2); margin-bottom: 8px; }
    .pp-email     { font-size: 12px; color: rgba(179,212,240,.7); display: flex; align-items: center; gap: 6px; margin-bottom: 12px; }
    .pp-badges    { display: flex; gap: 7px; flex-wrap: wrap; }
    .pp-pill      { display: inline-flex; align-items: center; gap: 5px; font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: .07em; }
    .pp-pill-blue   { background: rgba(46,109,180,.25);  border: 1px solid rgba(74,143,212,.4);  color: var(--blue2); }
    .pp-pill-teal   { background: rgba(14,124,134,.2);   border: 1px solid rgba(91,200,208,.35); color: var(--teal-l); }
    .pp-pill-amber  { background: rgba(180,83,9,.2);     border: 1px solid rgba(180,83,9,.35);   color: #FBBF24; }
    .pp-pill-danger { background: rgba(220,38,38,.18);   border: 1px solid rgba(220,38,38,.3);   color: #FCA5A5; }
    .pp-pill-dot    { width: 6px; height: 6px; border-radius: 50%; background: currentColor; animation: pp-pulse 1.8s ease-in-out infinite; }
    .pp-hero-id       { margin-left: auto; text-align: right; flex-shrink: 0; position: relative; z-index: 1; }
    .pp-hero-id-label { font-size: 10px; color: var(--blue2); text-transform: uppercase; letter-spacing: .1em; font-weight: 600; }
    .pp-hero-id-val   { font-family: 'DM Mono', monospace; font-size: 40px; font-weight: 500; color: rgba(255,255,255,.07); line-height: 1; margin-top: 2px; letter-spacing: -1px; }

    .pp-stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 16px; animation: pp-up .5s .1s ease both; }
    .pp-stat  { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px 18px 16px; position: relative; overflow: hidden; box-shadow: 0 1px 3px rgba(10,22,40,.06); transition: box-shadow .2s, transform .2s; }
    .pp-stat:hover { box-shadow: 0 4px 16px rgba(10,22,40,.1); transform: translateY(-2px); }
    .pp-stat::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, var(--lc, var(--blue5)), transparent); opacity: .7; }
    .pp-stat-label { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: .09em; font-weight: 700; margin-bottom: 8px; }
    .pp-stat-val   { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 800; letter-spacing: -1px; line-height: 1; color: var(--navy); }
    .pp-stat-sub   { font-size: 11px; color: var(--muted); margin-top: 5px; font-family: 'DM Mono', monospace; }

    .pp-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; animation: pp-up .5s .15s ease both; }

    .pp-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(10,22,40,.06); transition: box-shadow .2s; }
    .pp-card:hover { box-shadow: 0 4px 16px rgba(10,22,40,.09); }
    .pp-card-hdr { padding: 13px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 8px; background: var(--blue0); }
    .pp-card-icon  { width: 26px; height: 26px; border-radius: 7px; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0; }
    .pp-card-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--blue6); }
    .pp-field-row  { display: flex; align-items: center; justify-content: space-between; padding: 11px 20px; border-bottom: 1px solid var(--border); gap: 12px; transition: background .15s; }
    .pp-field-row:last-child { border-bottom: none; }
    .pp-field-row:hover { background: var(--blue0); }
    .pp-field-key { font-size: 12px; color: var(--muted); font-weight: 600; flex-shrink: 0; }
    .pp-field-val { font-family: 'DM Mono', monospace; font-size: 12px; color: var(--navy); text-align: right; }

    .pp-sessions  { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; margin-bottom: 16px; box-shadow: 0 1px 3px rgba(10,22,40,.06); animation: pp-up .5s .2s ease both; }
    .pp-sess-hdr  { padding: 14px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; background: var(--blue0); }
    .pp-sess-hdr-l{ display: flex; align-items: center; gap: 8px; }
    .pp-sess-count{ font-size: 12px; color: var(--muted); font-family: 'DM Mono', monospace; }

    .pp-sess-thead,
    .pp-sess-row   { display: grid; grid-template-columns: 36px 1fr 170px; gap: 12px; padding: 10px 20px; border-bottom: 1px solid var(--border); align-items: center; }
    .pp-sess-thead { background: var(--blue0); padding: 8px 20px; }
    .pp-sess-row:last-child { border-bottom: none; }
    .pp-sess-row   { transition: background .15s; animation: pp-slide .3s ease both; }
    .pp-sess-row:hover { background: var(--blue0); }

    .pp-sess-th { font-size: 10px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: .07em; }
    .pp-sess-th:last-child { text-align: right; }

    .pp-gen-btn {
      display: flex; align-items: center; gap: 7px;
      background: var(--blue5); color: #fff; border: none; border-radius: 8px; padding: 8px 16px;
      font-family: 'DM Sans', Arial, sans-serif; font-size: 12px; font-weight: 700;
      cursor: pointer; letter-spacing: .02em;
      transition: background .15s, transform .15s, box-shadow .15s;
      animation: pp-glow 3s ease-in-out infinite;
    }
    .pp-gen-btn:hover:not(:disabled) { background: var(--blue6); transform: translateY(-1px); box-shadow: 0 4px 16px rgba(46,109,180,.35); }
    .pp-gen-btn:disabled { opacity: .5; cursor: not-allowed; animation: none; }

    /* EXIT BUTTON — sleek red pill */
    .pp-exit-btn {
      display: inline-flex; align-items: center; gap: 5px;
      background: transparent;
      color: var(--danger);
      border: 1.5px solid rgba(220,38,38,.35);
      border-radius: 20px;
      padding: 3px 11px;
      font-family: 'DM Sans', Arial, sans-serif;
      font-size: 10px; font-weight: 700;
      cursor: pointer; letter-spacing: .06em; text-transform: uppercase;
      transition: background .15s, border-color .15s, transform .15s, box-shadow .15s;
      white-space: nowrap; margin-top: 5px;
    }
    .pp-exit-btn:hover:not(:disabled) {
      background: rgba(220,38,38,.09);
      border-color: rgba(220,38,38,.65);
      box-shadow: 0 0 0 3px rgba(220,38,38,.08);
      transform: translateY(-1px);
    }
    .pp-exit-btn:active:not(:disabled) { transform: scale(.96); }
    .pp-exit-btn:disabled { opacity: .38; cursor: not-allowed; }
    .pp-exit-btn-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--danger); flex-shrink: 0; }

    .pp-sess-list { max-height: 360px; overflow-y: auto; }
    .pp-sess-list::-webkit-scrollbar { width: 3px; }
    .pp-sess-list::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    .pp-s-icon  { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; }
    .pp-s-pin   { font-family: 'DM Mono', monospace; font-size: 15px; font-weight: 500; letter-spacing: .1em; color: var(--navy); }
    .pp-s-meta  { font-size: 10px; color: var(--muted); margin-top: 2px; font-family: 'DM Mono', monospace; }
    .pp-s-right { display: flex; flex-direction: column; align-items: flex-end; }
    .pp-s-price { font-family: 'Playfair Display', serif; font-size: 14px; font-weight: 700; color: var(--navy); }
    .pp-s-badge { display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 5px; text-transform: uppercase; letter-spacing: .06em; margin-top: 3px; }
    .pp-s-active    { background: #DCFCE7; color: var(--success); }
    .pp-s-completed { background: var(--blue0); color: var(--blue6); }
    .pp-s-pending   { background: #FEF3C7; color: var(--amber); }
    .pp-s-ready     { background: var(--blue1); color: var(--blue7); }

    .pp-latest { background: var(--dark); border-radius: 12px; padding: 32px; text-align: center; position: relative; overflow: hidden; margin-bottom: 24px; animation: pp-up .5s .25s ease both; }
    .pp-latest::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(46,109,180,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(46,109,180,.08) 1px, transparent 1px); background-size: 36px 36px; pointer-events: none; }
    .pp-latest::after  { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, var(--blue5), var(--blue4), transparent); }
    .pp-lp-label { font-size: 10px; text-transform: uppercase; letter-spacing: .12em; color: var(--blue2); font-weight: 700; margin-bottom: 12px; position: relative; z-index: 1; }
    .pp-lp-code  { font-family: 'DM Mono', monospace; font-size: 52px; font-weight: 500; letter-spacing: .25em; color: #fff; line-height: 1; position: relative; z-index: 1; text-shadow: 0 0 40px rgba(74,143,212,.5); }
    .pp-lp-sub   { font-size: 12px; color: var(--blue2); margin-top: 10px; font-family: 'DM Mono', monospace; position: relative; z-index: 1; }

    .pp-live      { display: inline-flex; align-items: center; gap: 7px; background: rgba(14,124,134,.15); border: 1px solid rgba(14,124,134,.4); border-radius: 20px; padding: 5px 12px; margin-bottom: 20px; }
    .pp-live-dot  { width: 7px; height: 7px; background: var(--teal); border-radius: 50%; animation: pp-pulse 1.5s ease-in-out infinite; }
    .pp-live-text { font-size: 11px; font-weight: 700; color: var(--teal-l); letter-spacing: .07em; }

    /* LOGOUT SECTION */
    .pp-logout-section {
      display: flex; align-items: center; justify-content: center;
      padding: 32px 0 16px;
      animation: pp-up .5s .3s ease both;
    }
    .pp-logout-btn {
      display: inline-flex; align-items: center; gap: 10px;
      background: var(--surface);
      color: var(--danger);
      border: 1.5px solid rgba(220,38,38,.3);
      border-radius: 12px;
      padding: 13px 32px;
      font-family: 'DM Sans', Arial, sans-serif;
      font-size: 13px; font-weight: 700;
      cursor: pointer; letter-spacing: .04em;
      transition: background .18s, border-color .18s, box-shadow .18s, transform .18s;
      box-shadow: 0 1px 4px rgba(220,38,38,.08);
    }
    .pp-logout-btn:hover:not(:disabled) {
      background: rgba(220,38,38,.06);
      border-color: rgba(220,38,38,.6);
      box-shadow: 0 4px 20px rgba(220,38,38,.15);
      transform: translateY(-2px);
    }
    .pp-logout-btn:active { transform: scale(.97); }
    .pp-logout-btn svg { flex-shrink: 0; }

    .pp-empty      { text-align: center; padding: 48px 20px; color: var(--muted); }
    .pp-empty-icon { font-size: 34px; margin-bottom: 10px; opacity: .35; }
    .pp-empty p    { font-size: 12px; line-height: 1.7; }

    .pp-skel { display: inline-block; border-radius: 6px; background: linear-gradient(90deg, var(--blue0) 25%, var(--blue1) 50%, var(--blue0) 75%); background-size: 200% 100%; animation: pp-shimmer 1.5s infinite; }

    @keyframes pp-up      { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
    @keyframes pp-slide   { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
    @keyframes pp-pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
    @keyframes pp-shimmer { to{background-position:-200% 0} }
    @keyframes pp-spin    { to{transform:rotate(360deg)} }
    @keyframes pp-glow    { 0%,100%{box-shadow:0 0 0 0 rgba(46,109,180,.4)} 50%{box-shadow:0 0 0 10px rgba(46,109,180,0)} }

    @media(max-width:700px){
      .pp-stats { grid-template-columns: repeat(2,1fr); }
      .pp-grid2 { grid-template-columns: 1fr; }
      .pp-hero  { flex-direction: column; text-align: center; }
      .pp-hero-id { margin-left: 0; text-align: center; }
      .pp-badges,.pp-email { justify-content: center; }
      .pp-sess-thead, .pp-sess-row { grid-template-columns: 32px 1fr; }
      .pp-sess-th:last-child, .pp-sess-row > *:last-child { display: none; }
    }
  `;
  document.head.appendChild(s);
}

const initials = (u) => {
  if (!u) return "?";
  return ((u.prenom?.[0] ?? "") + (u.name?.[0] ?? "")).toUpperCase() || u.username?.[0]?.toUpperCase() || "U";
};
const fmt     = (d) => d ? new Date(d).toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" }) : "—";
const fmtTime = (d) => d ? new Date(d).toLocaleTimeString("en-GB", { hour:"2-digit", minute:"2-digit" }) : "—";

const stClass = (s) => ({ active:"pp-s-active", completed:"pp-s-completed", pending:"pp-s-pending", ready_to_exit:"pp-s-ready" }[s] ?? "pp-s-pending");
const stIcon  = (s) => ({ active:{i:"🟢",bg:"rgba(26,107,58,.1)"}, completed:{i:"✅",bg:"rgba(30,77,140,.1)"}, ready_to_exit:{i:"🚗",bg:"rgba(46,109,180,.1)"} }[s] ?? {i:"🟡",bg:"rgba(180,83,9,.1)"});

const canExit = (status) => ["active", "pending", "ready_to_exit"].includes(status);

const HexLogo = () => (
  <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
    <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#1A3A6C" stroke="#2E6DB4" strokeWidth="1.5"/>
    <text x="32" y="42" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="bold" fontSize="24" fill="#fff">P</text>
  </svg>
);

function StatCard({ label, value, sub, lc, valColor }) {
  return (
    <div className="pp-stat" style={{"--lc": lc}}>
      <div className="pp-stat-label">{label}</div>
      <div className="pp-stat-val" style={valColor ? {color:valColor} : {}}>{value}</div>
      <div className="pp-stat-sub">{sub}</div>
    </div>
  );
}

function FieldRow({ label, value }) {
  return (
    <div className="pp-field-row">
      <span className="pp-field-key">{label}</span>
      <span className="pp-field-val">{value ?? "—"}</span>
    </div>
  );
}

// ── SessionRow ── exit pill button visible only on active/pending/ready
function SessionRow({ session, idx, onExit, isExiting }) {
  const ic = stIcon(session.status);
  const showExit = canExit(session.status);

  return (
    <div className="pp-sess-row" style={{animationDelay:`${idx * 0.04}s`}}>
      <div className="pp-s-icon" style={{background: ic.bg}}>{ic.i}</div>
      <div>
        <div className="pp-s-pin">{session.pin_code ?? "——"}</div>
        <div className="pp-s-meta">
          #{String(session.id).padStart(4,"0")} · {fmt(session.entry_time)} {fmtTime(session.entry_time)}
          {session.duration_minutes ? ` · ${session.duration_minutes}min` : ""}
        </div>
      </div>
      <div className="pp-s-right">
        <div className="pp-s-price">{parseFloat(session.total_price || 0).toFixed(2)} DH</div>
        <span className={`pp-s-badge ${stClass(session.status)}`}>{session.status?.replace("_"," ")}</span>
        {showExit && (
          <button
            className="pp-exit-btn"
            onClick={() => onExit(session.id)}
            disabled={isExiting}
          >
            {isExiting ? (
              <>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{animation:"pp-spin .7s linear infinite"}}>
                  <circle cx="12" cy="12" r="10" strokeDasharray="30 10"/>
                </svg>
                Sortie…
              </>
            ) : (
              <>
                <span className="pp-exit-btn-dot" />
                Quitter
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

// ── Logout button ──────────────────────────────────────────────────────
function LogoutButton({ onLogout }) {
  return (
    <div className="pp-logout-section">
      <button className="pp-logout-btn" onClick={onLogout}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        Se déconnecter
      </button>
    </div>
  );
}

// ── main ──────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const [user,        setUser]        = useState(null);
  const [sessions,    setSessions]    = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [userLoading, setUserLoading] = useState(true);
  const [exitingId,   setExitingId]   = useState(null);
  const userId = localStorage.getItem("user_id");
  const today = new Date().toLocaleDateString("en-GB", { weekday:"short", day:"numeric", month:"short", year:"numeric" });

  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (!userId) return;
    api.get(`/users/${userId}`)
      .then(res => setUser(res.data.data))
      .catch(console.error)
      .finally(() => setUserLoading(false));
  }, []);

  const fetchSessions = async () => {
    try {
      const userId = localStorage.getItem("user_id");
      const res = await api.get(`/sessions?user_id=${userId}`);
      setSessions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchSessions(); }, []);

  const generatePin = async () => {
    setLoading(true);
    try {
      await api.post("/sessions", { parking_id: 1, user_id: userId, rate_per_hour: 5 });
      await fetchSessions();
    } catch (err) {
      console.error(err);
      alert("Error generating PIN");
    } finally { setLoading(false); }
  };

  const exitSession = async (sessionId) => {
    setExitingId(sessionId);
    try {
      await api.put(`/sessions/${sessionId}`, { status: "completed" });
      await fetchSessions();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la sortie");
    } finally { setExitingId(null); }
  };

  // ── LOGOUT ──────────────────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("token"); // adapte selon ta clé
    window.location.href = "/login";  // adapte selon ta route login
  };

  const active    = sessions.filter(s => s.status === "active").length;
  const completed = sessions.filter(s => s.status === "completed").length;
  const spent     = sessions.reduce((a, s) => a + (parseFloat(s.total_price) || 0), 0);
  const latest    = [...sessions].sort((a, b) => b.id - a.id)[0];

  return (
    <div className="pp-wrap">
      <div className="pp-inner">

        <div className="pp-topbar">
          <div className="pp-topbar-left">
            <HexLogo />
            <span className="pp-topbar-name"><span>Smart</span>City Parking</span>
          </div>
          <span className="pp-topbar-date">{today}</span>
        </div>

        <div className="pp-hero">
          <div className="pp-hero-glow" />
          <div className="pp-avatar">{userLoading ? "?" : initials(user)}</div>
          <div className="pp-hero-info">
            <div className="pp-fullname">
              {userLoading
                ? <span className="pp-skel" style={{width:200,height:26,display:"inline-block"}} />
                : `${user?.prenom ?? ""} ${user?.name ?? ""}`.trim() || user?.username
              }
            </div>
            <div className="pp-username">@{user?.username ?? "..."}</div>
            <div className="pp-email">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              {user?.email ?? "..."}
            </div>
            <div className="pp-badges">
              {user?.role === "admin"
                ? <span className="pp-pill pp-pill-danger"><span className="pp-pill-dot"/>Admin</span>
                : <span className="pp-pill pp-pill-blue"><span className="pp-pill-dot"/>Actif</span>
              }
              {user?.is_admin && <span className="pp-pill pp-pill-amber">⚡ Super Admin</span>}
              <span className="pp-pill pp-pill-teal">🅿 Membre</span>
            </div>
          </div>
          <div className="pp-hero-id">
            <div className="pp-hero-id-label">User ID</div>
            <div className="pp-hero-id-val">#{String(user?.id ?? 0).padStart(3,"0")}</div>
          </div>
        </div>

        <div className="pp-stats">
          <StatCard label="Total Sessions" value={sessions.length}  sub="all time"    lc="#2E6DB4" />
          <StatCard label="Active Now"     value={active}           sub="in progress" lc="#0E7C86" valColor="var(--blue5)" />
          <StatCard label="Completed"      value={completed}        sub="sessions"    lc="#4A8FD4" />
          <StatCard label="Total Spent"    value={spent.toFixed(0)} sub="DH lifetime" lc="#B45309" />
        </div>

        <div className="pp-grid2">
          <div className="pp-card">
            <div className="pp-card-hdr">
              <div className="pp-card-icon" style={{background:"rgba(46,109,180,.12)"}}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2E6DB4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              </div>
              <span className="pp-card-title">Informations personnelles</span>
            </div>
            <FieldRow label="Prénom"   value={user?.prenom} />
            <FieldRow label="Nom"      value={user?.name} />
            <FieldRow label="Username" value={user?.username ? `@${user.username}` : "—"} />
            <FieldRow label="Email"    value={user?.email} />
          </div>

          <div className="pp-card">
            <div className="pp-card-hdr">
              <div className="pp-card-icon" style={{background:"rgba(14,124,134,.1)"}}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <span className="pp-card-title">Informations du compte</span>
            </div>
            <FieldRow label="User ID"       value={user?.id ? `#${String(user.id).padStart(3,"0")}` : "—"} />
            <FieldRow label="Rôle"          value={user?.role} />
            <FieldRow label="Admin"         value={user?.is_admin ? "Oui ✓" : "Non"} />
            <FieldRow label="Membre depuis" value={fmt(user?.created_at)} />
          </div>
        </div>

        <div className="pp-sessions">
          <div className="pp-sess-hdr">
            <div className="pp-sess-hdr-l">
              <div className="pp-card-icon" style={{width:26,height:26,borderRadius:7,background:"rgba(46,109,180,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>🅿</div>
              <span className="pp-card-title">Sessions de stationnement</span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <span className="pp-sess-count">{sessions.length} session{sessions.length !== 1 ? "s" : ""}</span>
              <button className="pp-gen-btn" onClick={generatePin} disabled={loading || userLoading}>
                {loading
                  ? <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" style={{animation:"pp-spin .7s linear infinite"}}><circle cx="12" cy="12" r="10" strokeDasharray="30 10"/></svg> Génération…</>
                  : "+ Générer PIN"
                }
              </button>
            </div>
          </div>

          <div className="pp-sess-thead">
            <div className="pp-sess-th"></div>
            <div className="pp-sess-th">PIN / Info</div>
            <div className="pp-sess-th" style={{textAlign:"right"}}>Montant · Statut</div>
          </div>

          <div className="pp-sess-list">
            {sessions.length === 0
              ? <div className="pp-empty"><div className="pp-empty-icon">🅿</div><p>Aucune session.<br/>Générez un PIN pour commencer.</p></div>
              : [...sessions].reverse().map((s, i) => (
                  <SessionRow
                    key={s.id}
                    session={s}
                    idx={i}
                    onExit={exitSession}
                    isExiting={exitingId === s.id}
                  />
                ))
            }
          </div>
        </div>

        {latest && (
          <div className="pp-latest">
            <div className="pp-live" style={{display:"inline-flex",marginBottom:16}}>
              <div className="pp-live-dot" />
              <span className="pp-live-text">LIVE</span>
            </div>
            <div className="pp-lp-label">Dernier code PIN</div>
            <div className="pp-lp-code">{latest.pin_code ?? "——"}</div>
            <div className="pp-lp-sub">
              {latest.status?.replace("_"," ")} · {parseFloat(latest.total_price || 0).toFixed(2)} DH
              {latest.entry_time ? ` · entré à ${fmtTime(latest.entry_time)}` : ""}
            </div>
          </div>
        )}

        {/* ── LOGOUT ── */}
        <LogoutButton onLogout={handleLogout} />

      </div>
    </div>
  );
}