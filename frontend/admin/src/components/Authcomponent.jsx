import { useState } from "react";

/* ══════════════════════════════════════
   STYLES (injected once globally)
══════════════════════════════════════ */
if (typeof document !== "undefined" && !document.getElementById("scp-auth-styles")) {
  const s = document.createElement("style");
  s.id = "scp-auth-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes auth-fadein  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes auth-fadeout { from{opacity:1;transform:translateY(0)} to{opacity:0;transform:translateY(-16px)} }
    @keyframes auth-scalein { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
    @keyframes auth-pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.75)} }
    @keyframes auth-float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes auth-spin    { to{transform:rotate(360deg)} }
    @keyframes auth-shake   { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-7px)} 40%,80%{transform:translateX(7px)} }
    @keyframes auth-glow    { 0%,100%{box-shadow:0 0 0 0 rgba(46,109,180,.4)} 50%{box-shadow:0 0 0 10px rgba(46,109,180,0)} }

    .auth-input:focus {
      border: 2px solid #2E6DB4 !important;
      box-shadow: 0 0 0 3px #D6E8F8 !important;
      outline: none;
    }
    .auth-input::placeholder { color: #9CA3AF; }
    .auth-input.err { border: 2px solid #DC2626 !important; box-shadow: 0 0 0 3px #FEE2E2 !important; }
    .auth-btn { transition: background .2s, transform .15s, box-shadow .2s; }
    .auth-btn:hover:not(:disabled) { background: #1E4D8C !important; transform: translateY(-1px); }
    .auth-btn:active:not(:disabled) { transform: scale(.98) !important; }
    .auth-toggle-link { transition: color .15s; cursor: pointer; }
    .auth-toggle-link:hover { color: #1A3A6C !important; text-decoration: underline; }
    .auth-eye { transition: color .15s; }
    .auth-eye:hover { color: #2E6DB4 !important; }
    .auth-val-item { transition: transform .15s; }
    .auth-val-item:hover { transform: translateX(5px); }
    .auth-shake { animation: auth-shake .4s ease !important; }
  `;
  document.head.appendChild(s);
}

/* ══════════════════════════════════════
   SVG ICONS
══════════════════════════════════════ */
export const IUser    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
export const IMail    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
export const ILock    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
export const IEyeOn   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
export const IEyeOff  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
export const IArrow   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
export const ISpin    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" style={{animation:"auth-spin .7s linear infinite"}}><circle cx="12" cy="12" r="10" strokeDasharray="30 10"/></svg>;
export const IShield  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
export const IUserPlus= () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>;

/* ── Hex Logo ── */
export const HexLogo = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#1A3A6C" stroke="#2E6DB4" strokeWidth="1.5"/>
    <polygon points="32,10 52,21 52,43 32,54 12,43 12,21" fill="none" stroke="rgba(74,143,212,.35)" strokeWidth="1"/>
    <text x="32" y="40" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="bold" fontSize="22" fill="#fff">P</text>
  </svg>
);

/* ── Style tokens (exported for reuse) ── */
export const labelStyle = {
  display:"block", fontSize:11, fontWeight:700,
  color:"#1E4D8C", letterSpacing:".05em",
  textTransform:"uppercase", marginBottom:6,
};
export const inputStyle = {
  width:"100%", padding:"10px 12px", fontSize:14,
  fontFamily:"'DM Sans',Arial,sans-serif",
  border:"1px solid #D1D5DB", borderRadius:7, outline:"none",
  color:"#111827", background:"#fff",
  boxSizing:"border-box", transition:"border .15s, box-shadow .15s",
};
export const iconWrapStyle = {
  position:"absolute", left:11, top:"50%",
  transform:"translateY(-50%)",
  color:"#9CA3AF", pointerEvents:"none", display:"flex",
};

/* ── Value items shown in brand panel ── */
export const VALUES = [
  { icon:"⬟", label:"Clarté",    desc:"Information lisible et hiérarchisée" },
  { icon:"◈", label:"Confiance", desc:"Bleu professionnel et stable" },
  { icon:"◎", label:"Modernité", desc:"IoT & Smart City en temps réel" },
];

/* ══════════════════════════════════════
   BRAND PANEL (left side, shared)
══════════════════════════════════════ */
export function BrandPanel({ mode }) {
  const isReg = mode === "register";
  return (
    <div
      style={{
        width:"42%", background:"#0A1628", display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center", padding:"48px 40px",
        position:"relative", overflow:"hidden", flexShrink:0,
      }}
    >
      {/* Decorative grid */}
      <div style={{ position:"absolute", inset:0,
        backgroundImage:"linear-gradient(rgba(46,109,180,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(46,109,180,.06) 1px,transparent 1px)",
        backgroundSize:"48px 48px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"40%", left:"50%", transform:"translate(-50%,-50%)",
        width:400, height:400,
        background:"radial-gradient(circle,rgba(46,109,180,.14) 0%,transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:-80, right:-80, width:280, height:280, borderRadius:"50%",
        border:"44px solid rgba(46,109,180,.08)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:-60, left:-60, width:200, height:200, borderRadius:"50%",
        border:"32px solid rgba(46,109,180,.06)", pointerEvents:"none" }} />

      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:300, textAlign:"center" }}>
        <div style={{ display:"inline-block", marginBottom:24,
          animation:"auth-fadein .5s ease both, auth-float 4s ease-in-out 1s infinite" }}>
          <HexLogo size={72} />
        </div>

        <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:26, fontWeight:800,
          color:"#fff", margin:"0 0 6px", lineHeight:1.2,
          animation:"auth-fadein .5s .08s ease both" }}>
          <span style={{ color:"#4A8FD4" }}>Smart</span>City<br/>Parking
        </h2>
        <p style={{ fontSize:11, color:"#B3D4F0", textTransform:"uppercase",
          letterSpacing:".1em", margin:"0 0 28px",
          animation:"auth-fadein .5s .14s ease both" }}>
          {isReg ? "Créez votre espace" : "Système de stationnement urbain"}
        </p>

        <div style={{ width:36, height:2, background:"#2E6DB4", borderRadius:2,
          margin:"0 auto 28px", animation:"auth-fadein .5s .2s ease both" }} />

        <div style={{ display:"flex", flexDirection:"column", gap:14, textAlign:"left",
          animation:"auth-fadein .5s .26s ease both" }}>
          {VALUES.map(v => (
            <div key={v.label} className="auth-val-item"
              style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
              <div style={{ width:28, height:28, borderRadius:6,
                background:"rgba(46,109,180,.2)", border:"1px solid rgba(46,109,180,.35)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, color:"#4A8FD4", flexShrink:0 }}>
                {v.icon}
              </div>
              <div>
                <p style={{ fontSize:13, fontWeight:600, color:"#fff", margin:"0 0 1px" }}>{v.label}</p>
                <p style={{ fontSize:12, color:"#B3D4F0", margin:0 }}>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display:"inline-flex", alignItems:"center", gap:7, marginTop:32,
          background:"rgba(14,124,134,.15)", border:"1px solid rgba(14,124,134,.4)",
          borderRadius:20, padding:"6px 16px",
          animation:"auth-fadein .5s .32s ease both" }}>
          <div style={{ width:7, height:7, background:"#0E7C86", borderRadius:"50%",
            animation:"auth-pulse 1.5s ease-in-out infinite" }} />
          <span style={{ fontSize:11, fontWeight:700, color:"#5BC8D0", letterSpacing:".07em" }}>LIVE</span>
          <span style={{ fontSize:11, color:"#B3D4F0" }}>Système actif</span>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   ERROR BANNER (shared)
══════════════════════════════════════ */
export function ErrBanner({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8,
      background:"#FEF2F2", border:"1px solid #FECACA",
      borderRadius:8, padding:"10px 14px", marginBottom:16,
      fontSize:13, color:"#DC2626", animation:"auth-fadein .25s ease" }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#DC2626"
        strokeWidth="2" strokeLinecap="round" style={{ flexShrink:0 }}>
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      {msg}
    </div>
  );
}