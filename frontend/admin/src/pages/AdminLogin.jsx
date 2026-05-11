import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../API/authApi";
import {
  BrandPanel, ErrBanner,
  IMail, ILock, IEyeOn, IEyeOff, IArrow, ISpin, IShield,
  labelStyle, inputStyle, iconWrapStyle,
} from "../components/Authcomponent";

export default function LoginPage() {
  const navigate          = useNavigate();
  const [form, setForm]   = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [shake, setShake]       = useState(false);

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      setError("Veuillez remplir tous les champs.");
      setShake(true); setTimeout(() => setShake(false), 500); return;
    }
    setLoading(true); setError("");
    try {
      const res = await login(form);
      localStorage.setItem("token", res.data.token);
      console.log(res.data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("auth", "true");
      if (res.data.user.role === "admin") {
        navigate("/"); 
      }
    } catch {
      setError("Email ou mot de passe incorrect.");
      setShake(true); setTimeout(() => setShake(false), 500);
    } finally { setLoading(false); }
  };

  return (
    <div style={{ fontFamily:"'DM Sans',Arial,sans-serif", display:"flex",
      minHeight:"100vh", background:"#F3F4F6", overflow:"hidden" }}>

      <BrandPanel mode="login" />

      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 32px" }}>
        <div style={{ width:"100%", maxWidth:400 }}>

          {/* Card */}
          <div className={shake ? "auth-shake" : ""}
            style={{ background:"#fff", borderRadius:16, border:"1px solid #E5E7EB",
              overflow:"hidden", boxShadow:"0 8px 32px rgba(10,22,40,.09)" }}>

            {/* Header */}
            <div style={{ background:"#0F2544", padding:"24px 28px 20px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:42, height:42, background:"#1A3A6C", borderRadius:10,
                  display:"flex", alignItems:"center", justifyContent:"center", color:"#B3D4F0" }}>
                  <IShield />
                </div>
                <div>
                  <p style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:18,
                    fontWeight:700, color:"#fff", margin:0 }}>Connexion</p>
                  <p style={{ fontSize:12, color:"#B3D4F0", margin:"2px 0 0" }}>Accédez à votre espace admin</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding:"28px 28px 24px" }}>

              {/* Email */}
              <div style={{ marginBottom:16 }}>
                <label style={labelStyle}>Adresse e-mail</label>
                <div style={{ position:"relative" }}>
                  <span style={iconWrapStyle}><IMail /></span>
                  <input className={`auth-input${error ? " err" : ""}`}
                    name="email" type="email" placeholder="admin@smartparking.ma"
                    value={form.email}
                    onChange={e => { setForm({ ...form, email: e.target.value }); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleLogin()}
                    style={{ ...inputStyle, paddingLeft:38 }} />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom:6 }}>
                <label style={labelStyle}>Mot de passe</label>
                <div style={{ position:"relative" }}>
                  <span style={iconWrapStyle}><ILock /></span>
                  <input className={`auth-input${error ? " err" : ""}`}
                    name="password" type={showPass ? "text" : "password"} placeholder="••••••••••"
                    value={form.password}
                    onChange={e => { setForm({ ...form, password: e.target.value }); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleLogin()}
                    style={{ ...inputStyle, paddingLeft:38, paddingRight:40 }} />
                  <button type="button" className="auth-eye"
                    onClick={() => setShowPass(!showPass)}
                    style={{ position:"absolute", right:11, top:"50%", transform:"translateY(-50%)",
                      background:"none", border:"none", cursor:"pointer", color:"#9CA3AF", padding:2, display:"flex" }}>
                    {showPass ? <IEyeOff /> : <IEyeOn />}
                  </button>
                </div>
              </div>

              <div style={{ textAlign:"right", marginBottom:20 }}>
                <span style={{ fontSize:12, color:"#2E6DB4", cursor:"pointer" }}>Mot de passe oublié ?</span>
              </div>

              <ErrBanner msg={error} />

              <button className="auth-btn" onClick={handleLogin} disabled={loading}
                style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  background: loading ? "#4A8FD4" : "#2E6DB4", color:"#fff", border:"none",
                  borderRadius:9, padding:"12px 24px", fontSize:14, fontWeight:600,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontFamily:"'DM Sans',Arial,sans-serif",
                  animation: !loading ? "auth-glow 3s ease-in-out infinite" : "none" }}>
                {loading ? <><ISpin /> Connexion en cours…</> : <>Se connecter <IArrow /></>}
              </button>

              <div style={{ display:"flex", alignItems:"center", gap:12, margin:"20px 0" }}>
                <div style={{ flex:1, height:1, background:"#EEF5FC" }} />
                <span style={{ fontSize:12, color:"#9CA3AF" }}>ou</span>
                <div style={{ flex:1, height:1, background:"#EEF5FC" }} />
              </div>

              <div style={{ textAlign:"center" }}>
                <span style={{ fontSize:13, color:"#6B7280" }}>Pas encore de compte ? </span>
                <span className="auth-toggle-link"
                  onClick={() => navigate("/register")}
                  style={{ fontSize:13, fontWeight:600, color:"#2E6DB4" }}>
                  S'inscrire →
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
                Connexion sécurisée · FabLab SmartCityParking v1.0<br/>
                Accès réservé aux administrateurs autorisés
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