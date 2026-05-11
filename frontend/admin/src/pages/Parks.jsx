import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getParkings,
  updateParking,
  createParking,
  deleteParking,
} from "../API/parkApi.js";

/* ── Inject styles once ── */
if (typeof document !== "undefined" && !document.getElementById("scp-parks-styles")) {
  const s = document.createElement("style");
  s.id = "scp-parks-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

    @keyframes scp-fadein  { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    @keyframes scp-slidein { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
    @keyframes scp-overlay { from { opacity:0; } to { opacity:1; } }

    .scp-tr:hover td { background: #F0F7FF !important; }
    .scp-tr td { transition: background .15s; }

    .scp-show-btn:hover   { background: #1E4D8C !important; }
    .scp-edit-btn:hover   { background: #1A3A6C !important; color:#fff !important; }
    .scp-delete-btn:hover { background: #B91C1C !important; }
    .scp-add-btn:hover    { background: #1E4D8C !important; }
    .scp-save-btn:hover   { background: #1E4D8C !important; }
    .scp-cancel-btn:hover { background: #E5E7EB !important; }

    .scp-input:focus {
      border: 2px solid #2E6DB4 !important;
      box-shadow: 0 0 0 3px #D6E8F8 !important;
      outline: none;
    }

    .scp-modal-backdrop {
      position: fixed; inset: 0;
      background: rgba(10,22,40,.45);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000;
      animation: scp-overlay .2s ease;
    }
    .scp-modal {
      background: #fff;
      border-radius: 14px;
      width: 100%; max-width: 620px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 32px 32px 28px;
      animation: scp-slidein .25s ease;
      box-shadow: 0 24px 60px rgba(10,22,40,.22);
    }
  `;
  document.head.appendChild(s);
}

/* ── Icons ── */
const IconPlus   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IconEdit   = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const IconTrash  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>;
const IconEye    = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconParking = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>;
const IconClose  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconPin    = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;

/* ── Field config for the form ── */
const FIELDS = [
  { name: "name",     label: "Nom du parking",  placeholder: "Ex: Parking Central",   col: 2 },
  { name: "adresse",  label: "Adresse",          placeholder: "Adresse complète",       col: 2 },
  { name: "street",   label: "Rue",              placeholder: "Nom de la rue",          col: 1 },
  { name: "city",     label: "Ville",            placeholder: "Ex: Casablanca",         col: 1 },
  { name: "country",  label: "Pays",             placeholder: "Ex: Maroc",              col: 1 },
  { name: "capacity", label: "Capacité",         placeholder: "Nb de places",           col: 1, type: "number" },
  { name: "tarif",    label: "Tarif (DH/h)",     placeholder: "Ex: 5",                  col: 1, type: "number" },
  { name: "lat",      label: "Latitude",         placeholder: "Ex: 33.5731",            col: 1 },
  { name: "lng",      label: "Longitude",        placeholder: "Ex: -7.5898",            col: 1 },
];

const EMPTY = { name:"", adresse:"", street:"", city:"", country:"", capacity:"", tarif:"", lat:"", lng:"" };

/* ── Confirm dialog ── */
function ConfirmModal({ parkName, onConfirm, onCancel }) {
  return (
    <div className="scp-modal-backdrop" onClick={onCancel}>
      <div className="scp-modal" style={{ maxWidth: 360 }} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign: "center", padding: "8px 0 20px" }}>
          <div style={{ width: 52, height: 52, background: "#FEE2E2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <IconTrash />
          </div>
          <p style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: "bold", color: "#1A3A6C", margin: "0 0 8px" }}>Supprimer le parking ?</p>
          <p style={{ fontSize: 13, color: "#6B7280" }}>
            <strong style={{ color: "#111827" }}>{parkName}</strong> sera supprimé définitivement.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="scp-cancel-btn" onClick={onCancel}
            style={{ ...btn.cancel, flex: 1 }}>Annuler</button>
          <button className="scp-delete-btn" onClick={onConfirm}
            style={{ ...btn.delete, flex: 1 }}>Supprimer</button>
        </div>
      </div>
    </div>
  );
}

/* ── Main component ── */
function Parks() {
  const navigate = useNavigate();
  const [parks, setParks]       = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit]     = useState(false);
  const [formData, setFormData] = useState(EMPTY);
  const [confirmId, setConfirmId] = useState(null);

  const fetchData = () => getParkings().then((res) => setParks(res.data.data));
  useEffect(() => { fetchData(); }, []);

  const handleAddClick = () => { setIsEdit(false); setFormData(EMPTY); setShowForm(true); };

  const handleEditClick = (park) => {
    setIsEdit(true);
    let lat = "", lng = "";
    if (park.location) {
      const m = park.location.match(/Point\((.*?),(.*?)\)/);
      if (m) { lat = m[1]; lng = m[2]; }
    }
    setFormData({ ...park, lat, lng });
    setShowForm(true);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData, location: `Point(${formData.lat},${formData.lng})` };
    delete data.lat; delete data.lng;
    const req = isEdit ? updateParking(formData.id, data) : createParking(data);
    req.then(() => { fetchData(); setShowForm(false); });
  };

  const confirmDelete = (id) => setConfirmId(id);
  const handleDelete  = () => { deleteParking(confirmId).then(() => { fetchData(); setConfirmId(null); }); };

  const confirmPark = parks.find(p => p.id === confirmId);

  return (
    <div style={css.page}>

      {/* ── Header ── */}
      <div style={css.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={css.hexBadge}><IconParking /></div>
          <div>
            <h1 style={css.title}>Parkings</h1>
            <p style={css.subtitle}>{parks.length} parking{parks.length !== 1 ? "s" : ""} enregistré{parks.length !== 1 ? "s" : ""}</p>
          </div>
        </div>
        <button className="scp-add-btn" onClick={handleAddClick} style={btn.add}>
          <IconPlus /> Ajouter un parking
        </button>
      </div>

      {/* ── Table ── */}
      <div style={css.tableCard}>
        <div style={{ overflowX: "auto" }}>
          <table style={css.table}>
            <thead>
              <tr>
                {["ID","Nom","Adresse","Ville","Pays","Capacité","Tarif","Actions"].map(h => (
                  <th key={h} style={css.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {parks.length === 0 ? (
                <tr>
                  <td colSpan={8} style={css.emptyCell}>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, padding:"32px 0" }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B3D4F0" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>
                      <span style={{ fontSize:13, color:"#9CA3AF" }}>Aucun parking trouvé</span>
                    </div>
                  </td>
                </tr>
              ) : parks.map((park, i) => (
                <tr key={park.id} className="scp-tr"
                  style={{ animation: `scp-fadein .4s ease ${i * 0.04}s both` }}>
                  <td style={css.tdMono}>#{String(park.id).padStart(3,"0")}</td>
                  <td style={css.tdBold}>{park.name}</td>
                  <td style={css.td}>
                    <span style={{ display:"flex", alignItems:"center", gap:5, color:"#6B7280", fontSize:13 }}>
                      <IconPin />{park.adresse}
                    </span>
                  </td>
                  <td style={css.td}>{park.city}</td>
                  <td style={css.td}>{park.country}</td>
                  <td style={css.tdCenter}>
                    <span style={css.capacityBadge}>{park.capacity} pl.</span>
                  </td>
                  <td style={css.tdCenter}>
                    <span style={css.tarifBadge}>{park.tarif} DH/h</span>
                  </td>
                  <td style={{ ...css.td, whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", gap:6 }}>
                      <button className="scp-show-btn"
                        onClick={() => navigate(`/places/${park.id}`)}
                        style={btn.show} title="Voir les places">
                        <IconEye /> Voir
                      </button>
                      <button className="scp-edit-btn"
                        onClick={() => handleEditClick(park)}
                        style={btn.edit} title="Modifier">
                        <IconEdit />
                      </button>
                      <button className="scp-delete-btn"
                        onClick={() => confirmDelete(park.id)}
                        style={btn.delete} title="Supprimer">
                        <IconTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Footer ── */}
      <div style={css.footer}>
        <div style={css.footerDot} />
        FabLab SmartCityParking v1.0 — Gestion des parkings
      </div>

      {/* ── Form Modal ── */}
      {showForm && (
        <div className="scp-modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="scp-modal" onClick={e => e.stopPropagation()}>

            {/* Modal header */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ ...css.hexBadge, width:38, height:38, borderRadius:8 }}><IconParking /></div>
                <div>
                  <p style={{ fontFamily:"Georgia,serif", fontSize:17, fontWeight:"bold", color:"#1A3A6C", margin:0 }}>
                    {isEdit ? "Modifier le parking" : "Nouveau parking"}
                  </p>
                  <p style={{ fontSize:12, color:"#6B7280", margin:0 }}>
                    {isEdit ? `Modification de ${formData.name}` : "Remplissez les informations ci-dessous"}
                  </p>
                </div>
              </div>
              <button onClick={() => setShowForm(false)}
                style={{ background:"none", border:"none", cursor:"pointer", color:"#9CA3AF", padding:4 }}>
                <IconClose />
              </button>
            </div>

            {/* Divider */}
            <div style={{ height:1, background:"#EEF5FC", margin:"0 0 22px" }} />

            <form onSubmit={handleSubmit}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px 20px" }}>
                {FIELDS.map((f) => (
                  <div key={f.name}
                    style={{ gridColumn: f.col === 2 ? "span 2" : "span 1" }}>
                    <label style={css.label}>{f.label}</label>
                    <input
                      className="scp-input"
                      name={f.name}
                      type={f.type || "text"}
                      placeholder={f.placeholder}
                      value={formData[f.name]}
                      onChange={handleChange}
                      style={css.input}
                    />
                  </div>
                ))}
              </div>

              <div style={{ height:1, background:"#EEF5FC", margin:"22px 0 20px" }} />

              <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
                <button type="button" className="scp-cancel-btn"
                  onClick={() => setShowForm(false)} style={btn.cancel}>
                  Annuler
                </button>
                <button type="submit" className="scp-save-btn" style={btn.save}>
                  {isEdit ? "Enregistrer les modifications" : "Créer le parking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Confirm Delete Modal ── */}
      {confirmId && (
        <ConfirmModal
          parkName={confirmPark?.name}
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   STYLES — SmartCityParking Charte Graphique v1.0
───────────────────────────────────────────── */
const css = {
  page: {
    minHeight: "100vh",
    background: "#F3F4F6",
    fontFamily: "'DM Sans', Arial, sans-serif",
    padding: "32px",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },
  hexBadge: {
    width: 44, height: 44,
    background: "#1A3A6C",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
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
  },
  tableCard: {
    background: "#ffffff",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 24,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 14,
    fontFamily: "'DM Sans', Arial, sans-serif",
  },
  th: {
    padding: "12px 18px",
    textAlign: "left",
    fontSize: 11,
    fontWeight: "bold",
    color: "#1E4D8C",
    textTransform: "uppercase",
    letterSpacing: ".05em",
    background: "#F8FAFD",
    borderBottom: "1px solid #EEF5FC",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "13px 18px",
    color: "#374151",
    borderBottom: "1px solid #F3F4F6",
    fontSize: 13,
  },
  tdMono: {
    padding: "13px 18px",
    fontFamily: "Courier New, monospace",
    fontSize: 12,
    color: "#6B7280",
    borderBottom: "1px solid #F3F4F6",
    whiteSpace: "nowrap",
  },
  tdBold: {
    padding: "13px 18px",
    fontWeight: 600,
    color: "#1A3A6C",
    fontSize: 14,
    borderBottom: "1px solid #F3F4F6",
    whiteSpace: "nowrap",
  },
  tdCenter: {
    padding: "13px 18px",
    textAlign: "center",
    borderBottom: "1px solid #F3F4F6",
  },
  capacityBadge: {
    background: "#EEF5FC",
    color: "#1E4D8C",
    fontSize: 11,
    fontWeight: "bold",
    padding: "3px 10px",
    borderRadius: 20,
    letterSpacing: ".03em",
    whiteSpace: "nowrap",
  },
  tarifBadge: {
    background: "#DCFCE7",
    color: "#1A6B3A",
    fontSize: 11,
    fontWeight: "bold",
    padding: "3px 10px",
    borderRadius: 20,
    letterSpacing: ".03em",
    whiteSpace: "nowrap",
  },
  emptyCell: {
    textAlign: "center",
    borderBottom: "none",
  },
  label: {
    display: "block",
    fontSize: 11,
    fontWeight: "bold",
    color: "#1E4D8C",
    letterSpacing: ".04em",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    padding: "9px 12px",
    fontSize: 14,
    fontFamily: "'DM Sans', Arial, sans-serif",
    border: "1px solid #D1D5DB",
    borderRadius: 6,
    outline: "none",
    color: "#111827",
    background: "#ffffff",
    boxSizing: "border-box",
    transition: "border .15s, box-shadow .15s",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 11,
    color: "#9CA3AF",
    justifyContent: "center",
    paddingTop: 4,
  },
  footerDot: {
    width: 6, height: 6,
    background: "#2E6DB4",
    borderRadius: "50%",
    opacity: .5,
  },
};

const btn = {
  add: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    background: "#2E6DB4",
    color: "#ffffff",
    border: "none",
    borderRadius: 8,
    padding: "10px 18px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', Arial, sans-serif",
    transition: "background .2s",
    letterSpacing: ".01em",
  },
  show: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    background: "#2E6DB4",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "6px 12px",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', Arial, sans-serif",
    transition: "background .15s",
    whiteSpace: "nowrap",
  },
  edit: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#EEF5FC",
    color: "#1E4D8C",
    border: "1px solid #B3D4F0",
    borderRadius: 6,
    padding: "6px 10px",
    fontSize: 12,
    cursor: "pointer",
    transition: "background .15s, color .15s",
  },
  delete: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#FEE2E2",
    color: "#DC2626",
    border: "1px solid #FECACA",
    borderRadius: 6,
    padding: "6px 10px",
    fontSize: 12,
    cursor: "pointer",
    transition: "background .15s, color .15s",
  },
  save: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    background: "#2E6DB4",
    color: "#ffffff",
    border: "none",
    borderRadius: 8,
    padding: "10px 20px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', Arial, sans-serif",
    transition: "background .2s",
  },
  cancel: {
    display: "inline-flex",
    alignItems: "center",
    background: "#F3F4F6",
    color: "#374151",
    border: "1px solid #E5E7EB",
    borderRadius: 8,
    padding: "10px 18px",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "'DM Sans', Arial, sans-serif",
    transition: "background .15s",
  },
};

export default Parks;