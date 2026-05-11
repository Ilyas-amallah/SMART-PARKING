import { useState } from "react";

/* ── Inject styles once ── */
if (typeof document !== "undefined" && !document.getElementById("scp-contact-styles")) {
  const s = document.createElement("style");
  s.id = "scp-contact-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700;800&display=swap');

    @keyframes scp-fadein  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes scp-scalein { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }
    @keyframes scp-pulse   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.82)} }
    @keyframes scp-float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
    @keyframes scp-spin    { to{transform:rotate(360deg)} }
    @keyframes scp-success { from{opacity:0;transform:scale(.92) translateY(8px)} to{opacity:1;transform:scale(1) translateY(0)} }

    .scp-input:focus, .scp-textarea:focus {
      border: 2px solid #2E6DB4 !important;
      box-shadow: 0 0 0 3px #D6E8F8 !important;
      outline: none;
    }
    .scp-input::placeholder, .scp-textarea::placeholder { color: #9CA3AF; }

    .scp-submit:hover:not(:disabled) { background: #1E4D8C !important; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(46,109,180,.3) !important; }
    .scp-submit:active:not(:disabled) { transform: scale(.98) !important; }
    .scp-submit { transition: background .2s, transform .15s, box-shadow .2s; }

    .scp-info-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(26,58,108,.10) !important; }
    .scp-info-card { transition: transform .18s, box-shadow .18s; }

    .scp-social:hover { background: #EEF5FC !important; color: #1A3A6C !important; }
    .scp-social { transition: background .15s, color .15s; }

    .scp-textarea { resize: vertical; min-height: 130px; }
  `;
  document.head.appendChild(s);
}

/* ── Icons ── */
const IconMail    = ({ size=20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
const IconPhone   = ({ size=20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.41 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.41a16 16 0 0 0 6 6l.76-.76a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const IconPin     = ({ size=20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconClock   = ({ size=20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconSend    = ({ size=16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const IconUser    = ({ size=16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconCheck   = ({ size=22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconSpinner = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" style={{ animation:"scp-spin .7s linear infinite" }}><circle cx="12" cy="12" r="10" strokeDasharray="30 10"/></svg>;
const IconLinkedIn = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const IconGithub  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>;

/* ── Contact info cards data ── */
const INFO_CARDS = [
  {
    icon: <IconMail size={22} />,
    iconBg: "#EEF5FC", iconColor: "#2E6DB4",
    accent: "#2E6DB4",
    label: "Email",
    value: "support@smartparking.com",
    sub: "Réponse sous 24h",
    delay: ".05s",
  },
  {
    icon: <IconPhone size={22} />,
    iconBg: "#DCFCE7", iconColor: "#1A6B3A",
    accent: "#1A6B3A",
    label: "Téléphone",
    value: "+212 6 12 34 56 78",
    sub: "Lun–Ven · 9h–18h",
    delay: ".12s",
  },
  {
    icon: <IconPin size={22} />,
    iconBg: "rgba(14,124,134,.1)", iconColor: "#0E7C86",
    accent: "#0E7C86",
    label: "Adresse",
    value: "Casablanca, Maroc",
    sub: "FabLab Centre Ville",
    delay: ".19s",
  },
  {
    icon: <IconClock size={22} />,
    iconBg: "#FEF3C7", iconColor: "#B45309",
    accent: "#B45309",
    label: "Horaires",
    value: "Lun–Ven 9h–18h",
    sub: "Support 24/7 en ligne",
    delay: ".26s",
  },
];

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
function Contact() {
  const [form, setForm]       = useState({ name:"", email:"", subject:"", message:"" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);
  const [errors, setErrors]   = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Nom requis";
    if (!form.email.trim())   e.email   = "Email requis";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Email invalide";
    if (!form.message.trim()) e.message = "Message requis";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1800);
  };

  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", background:"#F3F4F6", minHeight:"100vh", overflowX:"hidden" }}>

      {/* ════ HERO ════ */}
      <section style={{ background:"#0A1628", position:"relative", overflow:"hidden", padding:"64px 32px 72px", textAlign:"center" }}>
        <div style={{ position:"absolute", inset:0,
          backgroundImage:"linear-gradient(rgba(46,109,180,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(46,109,180,.07) 1px,transparent 1px)",
          backgroundSize:"48px 48px", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)",
          width:500, height:500, background:"radial-gradient(circle,rgba(46,109,180,.15) 0%,transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:-80, right:-80, width:280, height:280, borderRadius:"50%", border:"48px solid rgba(46,109,180,.08)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-60, left:-60, width:200, height:200, borderRadius:"50%", border:"32px solid rgba(46,109,180,.06)", pointerEvents:"none" }} />

        {/* Live badge */}
        <div style={{ display:"inline-flex", alignItems:"center", gap:8,
          border:"1px solid rgba(14,124,134,.5)", background:"rgba(14,124,134,.12)",
          borderRadius:24, padding:"7px 18px", marginBottom:28,
          position:"relative", zIndex:2, animation:"scp-fadein .5s ease" }}>
          <div style={{ width:7, height:7, background:"#0E7C86", borderRadius:"50%", animation:"scp-pulse 1.5s ease-in-out infinite" }} />
          <span style={{ fontSize:11, fontWeight:700, color:"#5BC8D0", letterSpacing:".08em", textTransform:"uppercase" }}>
            Support & Contact
          </span>
        </div>

        {/* Icon */}
        <div style={{ display:"inline-flex", width:72, height:72, borderRadius:18,
          background:"#1A3A6C", border:"2px solid rgba(46,109,180,.4)",
          alignItems:"center", justifyContent:"center", marginBottom:24,
          position:"relative", zIndex:2,
          animation:"scp-fadein .5s ease .05s both, scp-float 4s ease-in-out 1s infinite" }}>
          <IconMail size={32} />
        </div>

        <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:"clamp(30px,5vw,54px)", fontWeight:800, color:"#ffffff",
          margin:"0 0 16px", position:"relative", zIndex:2,
          animation:"scp-fadein .6s ease .1s both", lineHeight:1.15 }}>
          Contactez-<span style={{ color:"#4A8FD4" }}>nous</span>
        </h1>

        <p style={{ fontSize:16, color:"#B3D4F0", maxWidth:500, margin:"0 auto",
          lineHeight:1.7, position:"relative", zIndex:2, animation:"scp-fadein .6s ease .18s both" }}>
          Une question, une suggestion ou besoin d'assistance ?
          Notre équipe vous répond sous 24h.
        </p>
      </section>

      {/* ════ INFO CARDS ════ */}
      <section style={{ maxWidth:1100, margin:"-36px auto 0", padding:"0 28px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14 }}>
          {INFO_CARDS.map(c => (
            <div key={c.label} className="scp-info-card"
              style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:14,
                padding:"20px 18px", position:"relative", overflow:"hidden",
                animation:`scp-scalein .4s ease ${c.delay} both`,
                boxShadow:"0 4px 16px rgba(10,22,40,.07)" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:c.accent }} />
              <div style={{ width:44, height:44, borderRadius:11, background:c.iconBg,
                color:c.iconColor, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                {c.icon}
              </div>
              <p style={{ fontSize:11, fontWeight:700, color:"#9CA3AF", textTransform:"uppercase",
                letterSpacing:".07em", marginBottom:5 }}>{c.label}</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#1A3A6C", marginBottom:3, lineHeight:1.3 }}>{c.value}</p>
              <p style={{ fontSize:11, color:"#9CA3AF" }}>{c.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ════ FORM + SIDE INFO ════ */}
      <section style={{ maxWidth:1100, margin:"0 auto", padding:"40px 28px 72px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:24, alignItems:"start" }}>

          {/* ── Form card ── */}
          <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:16,
            overflow:"hidden", boxShadow:"0 4px 20px rgba(10,22,40,.07)",
            animation:"scp-fadein .5s ease .1s both" }}>

            {/* Form header */}
            <div style={{ background:"#0F2544", padding:"22px 28px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:40, height:40, background:"#1A3A6C", borderRadius:9,
                  display:"flex", alignItems:"center", justifyContent:"center", color:"#B3D4F0" }}>
                  <IconSend size={18} />
                </div>
                <div>
                  <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:17, fontWeight:700,
                    color:"#fff", margin:0 }}>Envoyer un message</p>
                  <p style={{ fontSize:12, color:"#B3D4F0", margin:"2px 0 0" }}>
                    Tous les champs marqués * sont requis
                  </p>
                </div>
              </div>
            </div>

            {/* Success state */}
            {sent ? (
              <div style={{ padding:"56px 32px", textAlign:"center", animation:"scp-success .4s ease" }}>
                <div style={{ width:72, height:72, borderRadius:"50%", background:"#DCFCE7",
                  color:"#1A6B3A", display:"flex", alignItems:"center", justifyContent:"center",
                  margin:"0 auto 20px" }}>
                  <IconCheck size={32} />
                </div>
                <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:22,
                  fontWeight:700, color:"#1A3A6C", marginBottom:10 }}>
                  Message envoyé !
                </h3>
                <p style={{ fontSize:14, color:"#6B7280", lineHeight:1.7, maxWidth:340, margin:"0 auto 24px" }}>
                  Merci pour votre message. Notre équipe vous contactera dans les 24 heures.
                </p>
                <button onClick={() => { setSent(false); setForm({ name:"", email:"", subject:"", message:"" }); }}
                  style={{ background:"#EEF5FC", color:"#2E6DB4", border:"1px solid #B3D4F0",
                    borderRadius:8, padding:"9px 22px", fontSize:13, fontWeight:600,
                    cursor:"pointer", fontFamily:"'DM Sans',Arial,sans-serif" }}>
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ padding:"28px 28px 24px" }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px 20px" }}>

                  {/* Name */}
                  <div style={{ gridColumn:"span 1" }}>
                    <label style={labelStyle}>Nom complet *</label>
                    <div style={{ position:"relative" }}>
                      <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", color:"#9CA3AF", pointerEvents:"none" }}>
                        <IconUser />
                      </span>
                      <input className="scp-input" name="name" type="text"
                        placeholder="Votre nom" value={form.name} onChange={handleChange}
                        style={{ ...inputStyle, paddingLeft:36,
                          border: errors.name ? "2px solid #DC2626" : "1px solid #D1D5DB" }} />
                    </div>
                    {errors.name && <p style={errStyle}>{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div style={{ gridColumn:"span 1" }}>
                    <label style={labelStyle}>Email *</label>
                    <div style={{ position:"relative" }}>
                      <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", color:"#9CA3AF", pointerEvents:"none" }}>
                        <IconMail size={15} />
                      </span>
                      <input className="scp-input" name="email" type="email"
                        placeholder="votre@email.com" value={form.email} onChange={handleChange}
                        style={{ ...inputStyle, paddingLeft:36,
                          border: errors.email ? "2px solid #DC2626" : "1px solid #D1D5DB" }} />
                    </div>
                    {errors.email && <p style={errStyle}>{errors.email}</p>}
                  </div>

                  {/* Subject */}
                  <div style={{ gridColumn:"span 2" }}>
                    <label style={labelStyle}>Sujet</label>
                    <input className="scp-input" name="subject" type="text"
                      placeholder="Ex: Question sur les parkings disponibles"
                      value={form.subject} onChange={handleChange}
                      style={{ ...inputStyle, border:"1px solid #D1D5DB" }} />
                  </div>

                  {/* Message */}
                  <div style={{ gridColumn:"span 2" }}>
                    <label style={labelStyle}>Message *</label>
                    <textarea className="scp-textarea" name="message"
                      placeholder="Décrivez votre demande en détail…"
                      value={form.message} onChange={handleChange}
                      style={{ ...inputStyle, paddingTop:10, paddingBottom:10,
                        border: errors.message ? "2px solid #DC2626" : "1px solid #D1D5DB",
                        resize:"vertical", minHeight:130, fontFamily:"'DM Sans',Arial,sans-serif" }} />
                    {errors.message && <p style={errStyle}>{errors.message}</p>}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height:1, background:"#EEF5FC", margin:"22px 0 20px" }} />

                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
                  <p style={{ fontSize:12, color:"#9CA3AF" }}>
                    Réponse garantie sous 24 heures ouvrables
                  </p>
                  <button type="submit" disabled={loading} className="scp-submit"
                    style={{ display:"inline-flex", alignItems:"center", gap:8,
                      background: loading ? "#4A8FD4" : "#2E6DB4",
                      color:"#fff", border:"none", borderRadius:9,
                      padding:"11px 24px", fontSize:14, fontWeight:600,
                      cursor: loading ? "not-allowed" : "pointer",
                      fontFamily:"'DM Sans',Arial,sans-serif" }}>
                    {loading ? <><IconSpinner /> Envoi en cours…</> : <><IconSend /> Envoyer le message</>}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ── Side panel ── */}
          <div style={{ display:"flex", flexDirection:"column", gap:16, animation:"scp-fadein .5s ease .18s both" }}>

            {/* About card */}
            <div style={{ background:"#0F2544", borderRadius:14, padding:"24px 22px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-40, right:-40, width:160, height:160, borderRadius:"50%",
                border:"30px solid rgba(46,109,180,.1)", pointerEvents:"none" }} />
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16, position:"relative", zIndex:1 }}>
                <div style={{ width:38, height:38, background:"#1A3A6C", borderRadius:9,
                  display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <svg width="18" height="18" viewBox="0 0 36 36" fill="none">
                    <polygon points="18,2 33,10.5 33,25.5 18,34 3,25.5 3,10.5" fill="none" stroke="white" strokeWidth="2"/>
                    <text x="18" y="24" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="white">P</text>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:15, fontWeight:700, color:"#fff", margin:0 }}>
                    <span style={{ color:"#4A8FD4" }}>Smart</span>City Parking
                  </p>
                  <p style={{ fontSize:11, color:"#B3D4F0", margin:"1px 0 0" }}>FabLab 2026</p>
                </div>
              </div>
              <p style={{ fontSize:13, color:"#B3D4F0", lineHeight:1.7, marginBottom:16, position:"relative", zIndex:1 }}>
                Projet étudiant développé au FabLab, combinant IoT, 
                cartographie en temps réel et gestion intelligente du stationnement urbain.
              </p>
              {/* Live status */}
              <div style={{ display:"inline-flex", alignItems:"center", gap:6,
                background:"rgba(14,124,134,.2)", border:"1px solid rgba(14,124,134,.4)",
                borderRadius:20, padding:"5px 12px", position:"relative", zIndex:1 }}>
                <div style={{ width:6, height:6, background:"#0E7C86", borderRadius:"50%", animation:"scp-pulse 1.5s ease-in-out infinite" }} />
                <span style={{ fontSize:10, fontWeight:700, color:"#5BC8D0", letterSpacing:".06em" }}>SYSTÈME ACTIF</span>
              </div>
            </div>

            {/* Team mini */}
            <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:14, padding:"20px 18px" }}>
              <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:14, fontWeight:700,
                color:"#1A3A6C", marginBottom:14 }}>L'équipe</p>
              {[
                { name:"Ilias Amallah",       role:"Full-Stack Developer - Chef d'équipe", initials:"IA", color:"#2E6DB4", bg:"#EEF5FC" },
                { name:"Abdelkarim El Ali",   role:"Full-Stack Developer", initials:"AK", color:"#0E7C86", bg:"rgba(14,124,134,.1)" }
              ].map((m, i) => (
                <div key={m.name} style={{ display:"flex", alignItems:"center", gap:12,
                  padding:"10px 0", borderBottom: i < 2 ? "1px solid #F3F4F6" : "none" }}>
                  <div style={{ width:36, height:36, borderRadius:"50%", background:m.bg, color:m.color,
                    display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
                    fontFamily:"'Playfair Display',Georgia,serif", fontSize:13, fontWeight:700 }}>
                    {m.initials}
                  </div>
                  <div>
                    <p style={{ fontSize:13, fontWeight:600, color:"#1A3A6C", margin:0 }}>{m.name}</p>
                    <p style={{ fontSize:11, color:"#9CA3AF", margin:"1px 0 0" }}>{m.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:14, padding:"18px" }}>
              <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:14, fontWeight:700,
                color:"#1A3A6C", marginBottom:12 }}>Retrouvez-nous</p>
              <div style={{ display:"flex", gap:10 }}>
                {[
                  { icon:<IconGithub />, label:"GitHub",   href:"https://github.com" },
                  { icon:<IconLinkedIn />, label:"LinkedIn", href:"https://www.linkedin.com/in/ilyas-amallah-796818330?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
                  { icon:<IconMail size={16} />, label:"Email", href:"mailto:ilyasamallah2@gmail.com" },
                ].map(l => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                    className="scp-social"
                    style={{ display:"inline-flex", alignItems:"center", gap:6,
                      background:"#F3F4F6", color:"#374151", border:"1px solid #E5E7EB",
                      borderRadius:8, padding:"8px 14px", fontSize:12, fontWeight:500,
                      textDecoration:"none", fontFamily:"'DM Sans',Arial,sans-serif" }}>
                    {l.icon} {l.label}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════ FOOTER ════ */}
      <footer style={{ background:"#0A1628", padding:"32px", borderTop:"1px solid rgba(46,109,180,.15)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", flexDirection:"column", alignItems:"center", gap:14 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, background:"#1A3A6C", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg width="16" height="16" viewBox="0 0 36 36" fill="none">
                <polygon points="18,2 33,10.5 33,25.5 18,34 3,25.5 3,10.5" fill="none" stroke="white" strokeWidth="2"/>
                <text x="18" y="24" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="13" fill="white">P</text>
              </svg>
            </div>
            <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:16, fontWeight:700, color:"#fff" }}>
              <span style={{ color:"#4A8FD4" }}>Smart</span>City Parking
            </span>
          </div>
          <div style={{ width:"100%", height:1, background:"rgba(46,109,180,.15)" }} />
          <p style={{ fontSize:11, color:"#4A8FD4", letterSpacing:".04em", textAlign:"center" }}>
            © 2026 SmartCity Parking · FabLab · Ilias Amallah & Abdelkarim El Ali 
          </p>
        </div>
      </footer>

    </div>
  );
}

/* ── Shared style tokens ── */
const labelStyle = {
  display:"block", fontSize:11, fontWeight:700,
  color:"#1E4D8C", letterSpacing:".05em",
  textTransform:"uppercase", marginBottom:6,
};
const inputStyle = {
  width:"100%", padding:"10px 12px", fontSize:14,
  fontFamily:"'DM Sans',Arial,sans-serif",
  borderRadius:7, outline:"none",
  color:"#111827", background:"#fff",
  boxSizing:"border-box", transition:"border .15s, box-shadow .15s",
};
const errStyle = {
  fontSize:11, color:"#DC2626", marginTop:5,
};

export default Contact;