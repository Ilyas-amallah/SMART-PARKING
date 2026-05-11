import "../styles/main.css";
/* ── Inject styles once ── */
if (typeof document !== "undefined" && !document.getElementById("scp-about-styles")) {
  const s = document.createElement("style");
  s.id = "scp-about-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:wght@700;800&display=swap');

    @keyframes scp-fadein  { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
    @keyframes scp-scalein { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:scale(1)} }
    @keyframes scp-pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.82)} }
    @keyframes scp-float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
    @keyframes scp-bar     { from{width:0} }
    @keyframes scp-ticker  { from{transform:translateX(0)} to{transform:translateX(-50%)} }

    .scp-about-feature:hover {
      transform: translateY(-3px) !important;
      box-shadow: 0 12px 32px rgba(26,58,108,.11) !important;
    }
    .scp-about-team:hover {
      transform: translateY(-3px) !important;
      box-shadow: 0 12px 28px rgba(26,58,108,.10) !important;
    }
    .scp-about-stat:hover {
      transform: translateY(-2px) !important;
    }
    .scp-about-feature, .scp-about-team, .scp-about-stat {
      transition: transform .2s, box-shadow .2s;
    }
  `;
  document.head.appendChild(s);
}

/* ── Icons ── */
const IconZap    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const IconMap    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>;
const IconShield = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconCar    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>;
const IconUsers  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconCheck  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconLive   = () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconStar   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconGithub = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>;

/* ── Data ── */
const FEATURES = [
  {
    icon: <IconZap />, iconBg: "#EEF5FC", iconColor: "#2E6DB4",
    accent: "#2E6DB4",
    title: "Temps Réel",
    desc: "Données IoT synchronisées instantanément. Les disponibilités s'affichent en direct sans aucun rafraîchissement.",
    delay: ".05s",
  },
  {
    icon: <IconMap />, iconBg: "rgba(14,124,134,.1)", iconColor: "#0E7C86",
    accent: "#0E7C86",
    title: "Carte Interactive",
    desc: "Visualisez tous les parkings sur carte OpenStreetMap. Marqueurs colorés dynamiques selon la disponibilité.",
    delay: ".12s",
  },
  {
    icon: <IconCar />, iconBg: "#DCFCE7", iconColor: "#1A6B3A",
    accent: "#1A6B3A",
    title: "Places en Direct",
    desc: "Suivi individuel de chaque place de stationnement. Libre ou occupé, mis à jour instantanément.",
    delay: ".19s",
  },
  {
    icon: <IconShield />, iconBg: "#FEE2E2", iconColor: "#DC2626",
    accent: "#DC2626",
    title: "Accès Sécurisé",
    desc: "Interface admin protégée par JWT. Gestion des parkings et des utilisateurs avec contrôle des droits.",
    delay: ".26s",
  },
  {
    icon: <IconUsers />, iconBg: "#F3F4F6", iconColor: "#1A3A6C",
    accent: "#1A3A6C",
    title: "Interface Moderne",
    desc: "Design épuré et professionnel. Navigation intuitive adaptée aux opérateurs et administrateurs.",
    delay: ".33s",
  },
  {
    icon: <IconZap />, iconBg: "#FEF3C7", iconColor: "#B45309",
    accent: "#B45309",
    title: "Alertes Intelligentes",
    desc: "Notifications automatiques quand un parking atteint sa capacité critique. Anticipez la saturation.",
    delay: ".40s",
  },
];

const STATS = [
  { val: "100%", label: "Temps réel",      color: "#2E6DB4", bg: "#EEF5FC" },
  { val: "IoT",  label: "Connecté",        color: "#0E7C86", bg: "rgba(14,124,134,.08)" },
  { val: "24/7", label: "Disponibilité",   color: "#1A6B3A", bg: "#DCFCE7" },
  { val: "v1.0", label: "FabLab 2026",     color: "#B45309", bg: "#FEF3C7" },
];

const TEAM = [
  {
    name: "Ilias Amallah",
    role: "Développeur Full-Stack - Chef d'équipe",
    initials: "IA",
    color: "#2E6DB4", bg: "#EEF5FC",
    delay: ".05s",
  },
  {
    name: "Abdelkarim El Ali",
    role: " Développeur Full-Stack",
    initials: "AK",
    color: "#0E7C86", bg: "rgba(14,124,134,.1)",
    delay: ".12s",
  }
];

const VALUES = [
  "Clarté — Information lisible et hiérarchisée",
  "Confiance — Bleu professionnel, données fiables",
  "Modernité — IoT et Smart City à l'ère du temps",
];

/* ── Hex logo ── */
const HexLogo = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <polygon points="32,4 58,18 58,46 32,60 6,46 6,18"
      fill="#1A3A6C" stroke="#2E6DB4" strokeWidth="1.5"/>
    <polygon points="32,10 52,21 52,43 32,54 12,43 12,21"
      fill="none" stroke="rgba(74,143,212,.35)" strokeWidth="1"/>
    <text x="32" y="40" textAnchor="middle"
      fontFamily="Georgia,serif" fontWeight="bold" fontSize="22" fill="#ffffff">P</text>
  </svg>
);

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
function About() {
  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", background:"#F3F4F6", minHeight:"100vh", overflowX:"hidden" }}>

      {/* ════ HERO ════ */}
      <section style={{
        background:"#0A1628", position:"relative", overflow:"hidden",
        padding:"72px 32px 80px", textAlign:"center",
      }}>
        {/* Grid bg */}
        <div style={{ position:"absolute", inset:0,
          backgroundImage:"linear-gradient(rgba(46,109,180,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(46,109,180,.07) 1px,transparent 1px)",
          backgroundSize:"48px 48px", pointerEvents:"none" }} />
        {/* Glow */}
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)",
          width:500, height:500, background:"radial-gradient(circle,rgba(46,109,180,.16) 0%,transparent 70%)",
          pointerEvents:"none" }} />
        {/* Circles */}
        <div style={{ position:"absolute", top:-80, right:-80, width:300, height:300, borderRadius:"50%",
          border:"48px solid rgba(46,109,180,.08)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-60, left:-60, width:220, height:220, borderRadius:"50%",
          border:"32px solid rgba(46,109,180,.06)", pointerEvents:"none" }} />

        {/* Live badge */}
        <div style={{ display:"inline-flex", alignItems:"center", gap:8,
          border:"1px solid rgba(14,124,134,.5)", background:"rgba(14,124,134,.12)",
          borderRadius:24, padding:"7px 18px", marginBottom:28,
          position:"relative", zIndex:2, animation:"scp-fadein .5s ease" }}>
          <div style={{ width:7, height:7, background:"#0E7C86", borderRadius:"50%", animation:"scp-pulse 1.5s ease-in-out infinite" }} />
          <IconLive />
          <span style={{ fontSize:11, fontWeight:700, color:"#5BC8D0", letterSpacing:".08em", textTransform:"uppercase" }}>
            Smart City Parking — FabLab 2026
          </span>
        </div>

        {/* Hex logo */}
        <div style={{ display:"inline-block", marginBottom:24, position:"relative", zIndex:2,
          animation:"scp-fadein .5s ease .05s both, scp-float 4s ease-in-out 1s infinite" }}>
          <HexLogo size={72} />
        </div>

        <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(32px,5vw,60px)",
          fontWeight:800, color:"#ffffff", margin:"0 0 16px",
          position:"relative", zIndex:2, animation:"scp-fadein .6s ease .1s both", lineHeight:1.15 }}>
          À propos de<br/>
          <span style={{ color:"#4A8FD4" }}>SmartCity Parking</span>
        </h1>

        <p style={{ fontSize:16, color:"#B3D4F0", maxWidth:560, margin:"0 auto 40px",
          lineHeight:1.7, position:"relative", zIndex:2, animation:"scp-fadein .6s ease .18s both" }}>
          Une plateforme intelligente de gestion du stationnement urbain,
          combinant IoT, temps réel et design professionnel.
        </p>

        {/* Stat pills */}
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap",
          position:"relative", zIndex:2, animation:"scp-fadein .6s ease .26s both" }}>
          {STATS.map(st => (
            <div key={st.label} className="scp-about-stat"
              style={{ background:"rgba(255,255,255,.06)", border:"1px solid rgba(178,212,240,.15)",
                borderRadius:12, padding:"14px 22px", minWidth:100, backdropFilter:"blur(6px)" }}>
              <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:26, fontWeight:700,
                color:"#4A8FD4", lineHeight:1 }}>{st.val}</div>
              <div style={{ fontSize:11, color:"#B3D4F0", fontWeight:600, textTransform:"uppercase",
                letterSpacing:".07em", marginTop:4 }}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════ MISSION ════ */}
      <section style={{ maxWidth:1120, margin:"0 auto", padding:"64px 32px 0" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32, alignItems:"center" }}>

          {/* Left text */}
          <div style={{ animation:"scp-fadein .5s ease both" }}>
            <p style={{ fontSize:11, fontWeight:700, color:"#2E6DB4", letterSpacing:".12em",
              textTransform:"uppercase", marginBottom:10 }}>Notre Mission</p>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(24px,3vw,34px)",
              fontWeight:700, color:"#1A3A6C", lineHeight:1.25, marginBottom:18 }}>
              Réduire la congestion,<br/>améliorer la mobilité
            </h2>
            <p style={{ fontSize:15, color:"#6B7280", lineHeight:1.75, marginBottom:16 }}>
              Smart Parking est une plateforme web innovante conçue pour aider
              les conducteurs à trouver rapidement des places de stationnement
              disponibles en temps réel.
            </p>
            <p style={{ fontSize:15, color:"#6B7280", lineHeight:1.75, marginBottom:24 }}>
              Notre système fournit des mises à jour en direct sur les places
              libres et occupées, rendant le stationnement plus facile,
              plus rapide et plus pratique pour tous.
            </p>

            {/* Values list */}
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {VALUES.map((v, i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10,
                  animation:`scp-fadein .4s ease ${.1 + i*.07}s both` }}>
                  <div style={{ width:22, height:22, borderRadius:"50%", background:"#DCFCE7",
                    color:"#1A6B3A", display:"flex", alignItems:"center", justifyContent:"center",
                    flexShrink:0, marginTop:1 }}>
                    <IconCheck />
                  </div>
                  <span style={{ fontSize:13, color:"#374151", lineHeight:1.6 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual card */}
          <div style={{ animation:"scp-scalein .5s ease .1s both" }}>
            <div style={{ background:"#0F2544", borderRadius:20, padding:"32px 28px",
              position:"relative", overflow:"hidden" }}>
              {/* bg circles */}
              <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%",
                border:"32px solid rgba(46,109,180,.1)", pointerEvents:"none" }} />
              <div style={{ position:"absolute", bottom:-30, left:-30, width:140, height:140, borderRadius:"50%",
                border:"24px solid rgba(46,109,180,.08)", pointerEvents:"none" }} />

              <div style={{ position:"relative", zIndex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
                  <HexLogo size={48} />
                  <div>
                    <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:18,
                      fontWeight:700, color:"#fff", margin:0 }}>
                      <span style={{ color:"#4A8FD4" }}>Smart</span>City Parking
                    </p>
                    <p style={{ fontSize:11, color:"#B3D4F0", margin:"3px 0 0",
                      textTransform:"uppercase", letterSpacing:".07em" }}>
                      Système de Stationnement Urbain
                    </p>
                  </div>
                </div>

                {/* mini stats */}
                {[
                  { label:"Places connectées", val:"200+", color:"#4A8FD4" },
                  { label:"Parkings gérés",    val:"12",   color:"#5BC8D0" },
                  { label:"Uptime système",    val:"99.9%",color:"#4ADE80" },
                ].map(r => (
                  <div key={r.label} style={{ display:"flex", justifyContent:"space-between",
                    alignItems:"center", padding:"12px 0", borderBottom:"1px solid rgba(178,212,240,.1)" }}>
                    <span style={{ fontSize:13, color:"#B3D4F0" }}>{r.label}</span>
                    <span style={{ fontFamily:"'Playfair Display',Georgia,serif",
                      fontSize:18, fontWeight:700, color:r.color }}>{r.val}</span>
                  </div>
                ))}

                {/* teal live badge */}
                <div style={{ display:"inline-flex", alignItems:"center", gap:6, marginTop:20,
                  background:"rgba(14,124,134,.2)", border:"1px solid rgba(14,124,134,.4)",
                  borderRadius:20, padding:"5px 14px" }}>
                  <div style={{ width:6, height:6, background:"#0E7C86", borderRadius:"50%",
                    animation:"scp-pulse 1.5s ease-in-out infinite" }} />
                  <span style={{ fontSize:11, fontWeight:700, color:"#5BC8D0", letterSpacing:".06em" }}>SYSTÈME ACTIF</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ FEATURES ════ */}
      <section style={{ maxWidth:1120, margin:"0 auto", padding:"64px 32px 0" }}>
        <p style={{ fontSize:11, fontWeight:700, color:"#2E6DB4", letterSpacing:".12em",
          textTransform:"uppercase", marginBottom:10, textAlign:"center" }}>Fonctionnalités</p>
        <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(24px,3vw,34px)",
          fontWeight:700, color:"#1A3A6C", textAlign:"center", marginBottom:36 }}>
          Conçu pour la ville intelligente
        </h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:18 }}>
          {FEATURES.map(f => (
            <div key={f.title} className="scp-about-feature"
              style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:14,
                padding:"24px 22px", position:"relative", overflow:"hidden",
                animation:`scp-scalein .4s ease ${f.delay} both`,
                boxShadow:"0 2px 8px rgba(10,22,40,.05)" }}>
              {/* top accent */}
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:f.accent, borderRadius:"14px 14px 0 0" }} />
              <div style={{ width:46, height:46, borderRadius:12, background:f.iconBg,
                color:f.iconColor, display:"flex", alignItems:"center", justifyContent:"center",
                marginBottom:16 }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:16, fontWeight:700,
                color:"#1A3A6C", marginBottom:8 }}>{f.title}</h3>
              <p style={{ fontSize:13, color:"#6B7280", lineHeight:1.7, margin:0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ════ TEAM ════ */}
      <section style={{ maxWidth:1120, margin:"0 auto", padding:"64px 32px 0" }}>
        <p style={{ fontSize:11, fontWeight:700, color:"#2E6DB4", letterSpacing:".12em",
          textTransform:"uppercase", marginBottom:10, textAlign:"center" }}>L'Équipe</p>
        <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(24px,3vw,34px)",
          fontWeight:700, color:"#1A3A6C", textAlign:"center", marginBottom:36 }}>
          Derrière le projet
        </h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:18 }}>
          {TEAM.map(m => (
            <div key={m.name} className="scp-about-team"
              style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:14,
                padding:"28px 24px", textAlign:"center",
                animation:`scp-scalein .4s ease ${m.delay} both`,
                boxShadow:"0 2px 8px rgba(10,22,40,.05)" }}>
              {/* Avatar */}
              <div style={{ width:64, height:64, borderRadius:"50%", background:m.bg,
                color:m.color, display:"flex", alignItems:"center", justifyContent:"center",
                margin:"0 auto 16px",
                fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, fontWeight:700,
                border:`2px solid ${m.color}22` }}>
                {m.initials}
              </div>
              <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:16, fontWeight:700,
                color:"#1A3A6C", marginBottom:4 }}>{m.name}</h3>
              <p style={{ fontSize:12, color:"#6B7280", marginBottom:14 }}>{m.role}</p>
              {/* Stars */}
              <div style={{ display:"flex", justifyContent:"center", gap:3, color:"#FBBF24" }}>
                {[...Array(5)].map((_, i) => <IconStar key={i} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════ CTA BANNER ════ */}
      <section style={{ maxWidth:1120, margin:"64px auto 0", padding:"0 32px" }}>
        <div style={{ background:"#0F2544", borderRadius:20, padding:"52px 48px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
          flexWrap:"wrap", gap:24, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", right:-60, top:-60, width:280, height:280, borderRadius:"50%",
            border:"48px solid rgba(46,109,180,.1)", pointerEvents:"none" }} />
          <div style={{ position:"absolute", left:-40, bottom:-40, width:180, height:180, borderRadius:"50%",
            border:"32px solid rgba(46,109,180,.08)", pointerEvents:"none" }} />
          <div style={{ position:"relative", zIndex:1, maxWidth:480 }}>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:26,
              fontWeight:700, color:"#fff", marginBottom:10 }}>
              Prêt à explorer la plateforme ?
            </h2>
            <p style={{ fontSize:14, color:"#B3D4F0", lineHeight:1.6, margin:0 }}>
              Accédez au tableau de bord, visualisez les parkings en direct
              et gérez votre infrastructure urbaine intelligente.
            </p>
          </div>
          <div style={{ display:"flex", gap:12, flexWrap:"wrap", position:"relative", zIndex:1 }}>
            <button style={{ display:"inline-flex", alignItems:"center", gap:8,
              background:"#2E6DB4", color:"#fff", border:"none", borderRadius:10,
              padding:"12px 24px", fontSize:14, fontWeight:600, cursor:"pointer",
              fontFamily:"'DM Sans',Arial,sans-serif" }}>
              Voir le Dashboard
            </button>
            <a href="https://github.com" target="_blank" rel="noreferrer"
              style={{ display:"inline-flex", alignItems:"center", gap:8,
                background:"rgba(255,255,255,.08)", color:"#B3D4F0",
                border:"1px solid rgba(178,212,240,.2)", borderRadius:10,
                padding:"12px 24px", fontSize:14, fontWeight:500,
                textDecoration:"none", fontFamily:"'DM Sans',Arial,sans-serif" }}>
              <IconGithub /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ════ FOOTER ════ */}
      <footer style={{ background:"#0A1628", marginTop:64, padding:"36px 32px 28px",
        borderTop:"1px solid rgba(46,109,180,.15)" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex",
          flexDirection:"column", alignItems:"center", gap:18 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:36, height:36, background:"#1A3A6C", borderRadius:8,
              display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg width="18" height="18" viewBox="0 0 36 36" fill="none">
                <polygon points="18,2 33,10.5 33,25.5 18,34 3,25.5 3,10.5"
                  fill="none" stroke="white" strokeWidth="2"/>
                <text x="18" y="24" textAnchor="middle"
                  fontFamily="Arial" fontWeight="bold" fontSize="14" fill="white">P</text>
              </svg>
            </div>
            <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:18, fontWeight:700, color:"#fff" }}>
              <span style={{ color:"#4A8FD4" }}>Smart</span>City Parking
            </span>
          </div>
          <div style={{ width:"100%", height:1, background:"rgba(46,109,180,.15)" }} />
          <p style={{ fontSize:12, color:"#4A8FD4", letterSpacing:".04em", textAlign:"center" }}>
            © 2026 SmartCity Parking · FabLab · Ilias Amallah & Abdelkarim El Ali 
          </p>
        </div>
      </footer>

    </div>
  );
}

export default About;