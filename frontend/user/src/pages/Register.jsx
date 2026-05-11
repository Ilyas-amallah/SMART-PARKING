import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../API/axios";
import {
  BrandPanel, ErrBanner,
  IUser, IMail, ILock, IEyeOn, IEyeOff, IArrow, ISpin, IShield, IUserPlus,
  labelStyle, inputStyle, iconWrapStyle,
} from "../components/Authcomponent";

export default function RegisterPage() {
  const navigate          = useNavigate();
  const [form, setForm]   = useState({ username:"", name:"", prenom:"", email:"", password:"" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [shake, setShake]       = useState(false);

  const handleRegister = async () => {
    if (!form.name || !form.prenom || !form.email || !form.password) {
      setError("Veuillez remplir tous les champs.");
      setShake(true); setTimeout(() => setShake(false), 500); return;
    }
    setLoading(true); setError("");
    try {
      await api.post("/register", form);
      navigate("/login");
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
      setShake(true); setTimeout(() => setShake(false), 500);
    } finally { setLoading(false); }
  };

  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", display:"flex",
      minHeight:"100vh", background:"#F3F4F6", overflow:"hidden" }}>

      <BrandPanel mode="register" />

      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 32px" }}>
        <div style={{ width:"100%", maxWidth:440 }}>

          {/* Card */}
          <div className={shake ? "auth-shake" : ""}
            style={{ background:"#fff", borderRadius:16, border:"1px solid #E5E7EB",
              overflow:"hidden", boxShadow:"0 8px 32px rgba(10,22,40,.09)" }}>

            {/* Header */}
            <div style={{ background:"#0F2544", padding:"24px 28px 20px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:42, height:42, background:"#1A3A6C", borderRadius:10,
                  display:"flex", alignItems:"center", justifyContent:"center", color:"#B3D4F0" }}>
                  <IUserPlus />
                </div>
                <div>
                  <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:18,
                    fontWeight:700, color:"#fff", margin:0 }}>Créer un compte</p>
                  <p style={{ fontSize:12, color:"#B3D4F0", margin:"2px 0 0" }}>Rejoignez Smart City Parking</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding:"28px 28px 24px" }}>

              {/* Username (NEW FIELD ADDED) */}
              <div style={{ marginBottom:16 }}>
                <label style={labelStyle}>Nom d'utilisateur</label>
                <div style={{ position:"relative" }}>
                  <span style={iconWrapStyle}><IUser /></span>
                  <input
                    className="auth-input"
                    name="username"
                    type="text"
                    placeholder="john_wick"
                    value={form.username}
                    onChange={e => { setForm({ ...form, username: e.target.value }); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleRegister()}
                    style={{ ...inputStyle, paddingLeft:38 }}
                  />
                </div>
              </div>

              {/* First + Last name */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                <div>
                  <label style={labelStyle}>Prénom</label>
                  <div style={{ position:"relative" }}>
                    <span style={iconWrapStyle}><IUser /></span>
                    <input className={`auth-input${error && !form.name ? " err" : ""}`}
                      name="name" type="text" placeholder="John"
                      value={form.name}
                      onChange={e => { setForm({ ...form, name: e.target.value }); setError(""); }}
                      onKeyDown={e => e.key === "Enter" && handleRegister()}
                      style={{ ...inputStyle, paddingLeft:38 }} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Nom</label>
                  <div style={{ position:"relative" }}>
                    <span style={iconWrapStyle}><IUser /></span>
                    <input className={`auth-input${error && !form.prenom ? " err" : ""}`}
                      name="prenom" type="text" placeholder="Winchester"
                      value={form.prenom}
                      onChange={e => { setForm({ ...form, prenom: e.target.value }); setError(""); }}
                      onKeyDown={e => e.key === "Enter" && handleRegister()}
                      style={{ ...inputStyle, paddingLeft:38 }} />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div style={{ marginBottom:16 }}>
                <label style={labelStyle}>Adresse e-mail</label>
                <div style={{ position:"relative" }}>
                  <span style={iconWrapStyle}><IMail /></span>
                  <input className={`auth-input${error && !form.email ? " err" : ""}`}
                    name="email" type="email" placeholder="johnwinchester@gmail.com"
                    value={form.email}
                    onChange={e => { setForm({ ...form, email: e.target.value }); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleRegister()}
                    style={{ ...inputStyle, paddingLeft:38 }} />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom:6 }}>
                <label style={labelStyle}>Mot de passe</label>
                <div style={{ position:"relative" }}>
                  <span style={iconWrapStyle}><ILock /></span>
                  <input className={`auth-input${error && !form.password ? " err" : ""}`}
                    name="password" type={showPass ? "text" : "password"} placeholder="••••••••••"
                    value={form.password}
                    onChange={e => { setForm({ ...form, password: e.target.value }); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleRegister()}
                    style={{ ...inputStyle, paddingLeft:38, paddingRight:40 }} />
                  <button type="button" className="auth-eye"
                    onClick={() => setShowPass(!showPass)}
                    style={{ position:"absolute", right:11, top:"50%", transform:"translateY(-50%)",
                      background:"none", border:"none", cursor:"pointer", color:"#9CA3AF", padding:2, display:"flex" }}>
                    {showPass ? <IEyeOff /> : <IEyeOn />}
                  </button>
                </div>
              </div>

              <p style={{ fontSize:11, color:"#9CA3AF", margin:"6px 0 20px" }}>
                Minimum 8 caractères recommandés
              </p>

              <ErrBanner msg={error} />

              <button className="auth-btn" onClick={handleRegister} disabled={loading}
                style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  background: loading ? "#4A8FD4" : "#2E6DB4", color:"#fff", border:"none",
                  borderRadius:9, padding:"12px 24px", fontSize:14, fontWeight:600,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontFamily:"'DM Sans',Arial,sans-serif",
                  animation: !loading ? "auth-glow 3s ease-in-out infinite" : "none" }}>
                {loading ? <><ISpin /> Création en cours…</> : <>Créer mon compte <IArrow /></>}
              </button>

              <div style={{ display:"flex", alignItems:"center", gap:12, margin:"20px 0" }}>
                <div style={{ flex:1, height:1, background:"#EEF5FC" }} />
                <span style={{ fontSize:12, color:"#9CA3AF" }}>ou</span>
                <div style={{ flex:1, height:1, background:"#EEF5FC" }} />
              </div>

              <div style={{ textAlign:"center" }}>
                <span style={{ fontSize:13, color:"#6B7280" }}>Déjà un compte ? </span>
                <span className="auth-toggle-link"
                  onClick={() => navigate("/login")}
                  style={{ fontSize:13, fontWeight:600, color:"#2E6DB4" }}>
                  Se connecter →
                </span>
              </div>
            </div>

            {/* Footer */}
            <div style={{ borderTop:"1px solid #EEF5FC", padding:"14px 28px",
              display:"flex", alignItems:"center", gap:8, background:"#F8FAFD" }}>
              <div style={{ width:26, height:26, background:"#EEF5FC", borderRadius:"50%",
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"#2E6DB4", flexShrink:0 }}>
                <IShield />
              </div>
              <p style={{ fontSize:11, color:"#9CA3AF", margin:0, lineHeight:1.5 }}>
                Inscription sécurisée · FabLab SmartCityParking v1.0<br/>
                Vos données sont protégées et chiffrées
              </p>
            </div>
          </div>

          <p style={{ textAlign:"center", fontSize:11, color:"#9CA3AF", marginTop:20,
            display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
            <span style={{ width:5, height:5, background:"#2E6DB4", borderRadius:"50%",
              display:"inline-block", opacity:.5 }} />
            © 2026 SmartCity Parking · FabLab
          </p>
        </div>
      </div>
    </div>
  );
}