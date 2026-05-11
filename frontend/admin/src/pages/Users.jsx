import { useEffect, useState } from "react";
import api from "../API/axios";

/* ─── SmartCityParking Design Tokens ─── */
const T = {
  navy900: "#0A1628",
  navy800: "#0F2544",
  blue700: "#1A3A6C",
  blue600: "#1E4D8C",
  blue500: "#2E6DB4",
  blue400: "#4A8FD4",
  blue200: "#B3D4F0",
  blue100: "#D6E8F8",
  blue50:  "#EEF5FC",
  teal600: "#0E7C86",
  teal100: "#D0F0F3",
  success: "#1A6B3A",
  danger:  "#DC2626",
  warning: "#B45309",
  neutral: "#111827",
  muted:   "#6B7280",
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Georgia&display=swap');

  .scp-users * { box-sizing: border-box; margin: 0; padding: 0; }

  .scp-users {
    font-family: Arial, sans-serif;
    background: #F3F4F6;
    min-height: 100vh;
    padding: 32px;
    color: ${T.neutral};
  }

  /* ── Header ── */
  .scp-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }
  .scp-header h1 {
    font-family: Georgia, serif;
    font-size: 28px;
    font-weight: bold;
    color: ${T.blue700};
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .scp-header h1 .icon-badge {
    width: 36px; height: 36px;
    background: ${T.blue500};
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-size: 18px;
    flex-shrink: 0;
  }
  .scp-header h1 span { color: ${T.blue400}; }

  .btn-add-scp {
    background: ${T.blue500};
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 10px 24px;
    font-family: Arial, sans-serif;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    display: flex; align-items: center; gap: 8px;
    transition: background 0.2s, transform 0.1s;
    letter-spacing: 0.03em;
  }
  .btn-add-scp:hover { background: ${T.blue600}; transform: translateY(-1px); }
  .btn-add-scp:active { transform: translateY(0); }

  /* ── Stats Strip ── */
  .scp-stats {
    display: flex;
    gap: 16px;
    margin-bottom: 24px;
  }
  .scp-stat-card {
    background: #fff;
    border: 1px solid #E5EAF0;
    border-radius: 8px;
    padding: 16px 24px;
    display: flex;
    align-items: center;
    gap: 14px;
    box-shadow: 0 1px 3px rgba(10,22,40,0.07);
    flex: 1;
  }
  .scp-stat-icon {
    width: 40px; height: 40px;
    background: ${T.blue50};
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
  }
  .scp-stat-label { font-size: 11px; color: ${T.muted}; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; }
  .scp-stat-value { font-size: 22px; font-weight: bold; color: ${T.navy800}; font-family: Georgia, serif; }

  /* ── Table Wrapper ── */
  .scp-table-wrap {
    background: #fff;
    border-radius: 8px;
    border: 1px solid #E5EAF0;
    box-shadow: 0 1px 3px rgba(10,22,40,0.07);
    overflow: hidden;
  }
  .scp-table-header {
    background: ${T.blue700};
    padding: 14px 24px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .scp-table-header span {
    color: ${T.blue100};
    font-size: 13px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .scp-table-header .dot {
    width: 8px; height: 8px;
    background: ${T.teal600};
    border-radius: 50%;
    animation: pulse-dot 2s infinite;
  }
  @keyframes pulse-dot {
    0%,100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.3); }
  }

  .scp-table { width: 100%; border-collapse: collapse; }
  .scp-table thead tr { border-bottom: 1px solid ${T.blue100}; }
  .scp-table thead th {
    padding: 12px 20px;
    text-align: left;
    font-size: 11px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${T.muted};
    background: ${T.blue50};
  }
  .scp-table tbody tr {
    border-bottom: 1px solid #F1F5FB;
    transition: background 0.15s;
  }
  .scp-table tbody tr:last-child { border-bottom: none; }
  .scp-table tbody tr:hover { background: ${T.blue50}; }
  .scp-table td { padding: 14px 20px; font-size: 14px; color: ${T.neutral}; vertical-align: middle; }

  .scp-id { font-family: 'Courier New', monospace; font-size: 12px; color: ${T.blue600}; font-weight: bold; }

  /* ── Avatar ── */
  .scp-avatar-row { display: flex; align-items: center; gap: 12px; }
  .scp-avatar {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, ${T.blue500}, ${T.blue700});
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-size: 13px;
    font-weight: bold;
    flex-shrink: 0;
  }
  .scp-name { font-weight: bold; font-size: 14px; color: ${T.navy800}; }
  .scp-username { font-size: 12px; color: ${T.muted}; }

  /* ── Role Pill ── */
  .scp-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 9999px;
    font-size: 11px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .scp-pill.admin { background: ${T.blue100}; color: ${T.blue700}; }
  .scp-pill.user  { background: #F3F4F6; color: ${T.muted}; }

  /* ── Admin dot ── */
  .scp-admin-yes { color: ${T.success}; font-weight: bold; display: flex; align-items: center; gap: 5px; }
  .scp-admin-no  { color: ${T.muted}; }

  /* ── Actions ── */
  .scp-actions { display: flex; gap: 8px; }
  .btn-edit-scp {
    background: ${T.blue50};
    color: ${T.blue600};
    border: 1px solid ${T.blue200};
    border-radius: 6px;
    padding: 6px 14px;
    font-size: 12px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.15s;
  }
  .btn-edit-scp:hover { background: ${T.blue100}; border-color: ${T.blue400}; }
  .btn-delete-scp {
    background: #FEF2F2;
    color: ${T.danger};
    border: 1px solid #FECACA;
    border-radius: 6px;
    padding: 6px 14px;
    font-size: 12px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.15s;
  }
  .btn-delete-scp:hover { background: #FEE2E2; }

  /* ── Empty state ── */
  .scp-empty {
    text-align: center;
    padding: 48px;
    color: ${T.muted};
    font-size: 14px;
  }
  .scp-empty-icon { font-size: 40px; margin-bottom: 12px; }

  /* ── Modal Backdrop ── */
  .scp-backdrop {
    position: fixed; inset: 0;
    background: rgba(10,22,40,0.6);
    backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  /* ── Modal Card ── */
  .scp-modal {
    background: #fff;
    border-radius: 12px;
    width: 560px;
    max-width: 95vw;
    box-shadow: 0 20px 60px rgba(10,22,40,0.25);
    overflow: hidden;
    animation: slideUp 0.25s ease;
  }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  .scp-modal-head {
    background: ${T.blue700};
    padding: 20px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .scp-modal-head h2 {
    font-family: Georgia, serif;
    color: #fff;
    font-size: 18px;
    display: flex; align-items: center; gap: 8px;
  }
  .scp-modal-close {
    background: rgba(255,255,255,0.1);
    border: none;
    color: #fff;
    width: 28px; height: 28px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s;
  }
  .scp-modal-close:hover { background: rgba(255,255,255,0.2); }

  .scp-modal-body { padding: 24px; }

  .scp-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .scp-form-group { display: flex; flex-direction: column; gap: 6px; }
  .scp-form-group.full { grid-column: 1 / -1; }
  .scp-form-group label { font-size: 12px; font-weight: bold; color: ${T.blue700}; text-transform: uppercase; letter-spacing: 0.06em; }
  .scp-form-group input,
  .scp-form-group select {
    border: 1px solid #D1D5DB;
    border-radius: 6px;
    padding: 8px 12px;
    font-size: 14px;
    font-family: Arial, sans-serif;
    color: ${T.neutral};
    transition: border 0.15s, box-shadow 0.15s;
    outline: none;
    background: #fff;
  }
  .scp-form-group input:focus,
  .scp-form-group select:focus {
    border: 2px solid ${T.blue500};
    box-shadow: 0 0 0 3px ${T.blue100};
  }
  .scp-form-group input::placeholder { color: #9CA3AF; }

  .scp-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding-top: 16px;
    border-top: 1px solid #F1F5FB;
  }
  .btn-cancel-scp {
    background: #fff;
    color: ${T.muted};
    border: 1px solid #E5E7EB;
    border-radius: 6px;
    padding: 10px 20px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.15s;
  }
  .btn-cancel-scp:hover { background: #F9FAFB; color: ${T.neutral}; }
  .btn-submit-scp {
    background: ${T.blue500};
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 10px 24px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.15s;
  }
  .btn-submit-scp:hover { background: ${T.blue600}; }
`;

function getInitials(name, prenom) {
  const a = (name || "?")[0] || "";
  const b = (prenom || "")[0] || "";
  return (a + b).toUpperCase();
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({});

  const fetchData = () => {
    api.get("/users")
      .then((res) => setUsers(res.data.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddClick = () => {
    setIsEdit(false);
    setFormData({ username: "", name: "", prenom: "", email: "", password: "", role: "", is_admin: 0 });
    setShowForm(true);
  };

  const handleEditClick = (user) => { setIsEdit(true); setFormData(user); setShowForm(true); };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === "is_admin" ? Number(value) : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const req = isEdit ? api.put(`/users/${formData.id}`, formData) : api.post("/users", formData);
    req.then(() => { fetchData(); setShowForm(false); });
  };

  const handleDelete = (id) => { api.delete(`/users/${id}`).then(() => fetchData()); };

  const adminCount = users.filter(u => u.is_admin).length;

  return (
    <>
      <style>{CSS}</style>
      <div className="scp-users">

        {/* Header */}
        <div className="scp-header">
          <h1>
            <div className="icon-badge">👤</div>
            Users <span>Management</span>
          </h1>
          <button className="btn-add-scp" onClick={handleAddClick}>
            + Add User
          </button>
        </div>

        {/* Stats */}
        <div className="scp-stats">
          <div className="scp-stat-card">
            <div className="scp-stat-icon">👥</div>
            <div>
              <div className="scp-stat-label">Total Users</div>
              <div className="scp-stat-value">{users.length}</div>
            </div>
          </div>
          <div className="scp-stat-card">
            <div className="scp-stat-icon">⚙️</div>
            <div>
              <div className="scp-stat-label">Admins</div>
              <div className="scp-stat-value">{adminCount}</div>
            </div>
          </div>
          <div className="scp-stat-card">
            <div className="scp-stat-icon">👤</div>
            <div>
              <div className="scp-stat-label">Regular Users</div>
              <div className="scp-stat-value">{users.length - adminCount}</div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="scp-backdrop" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
            <div className="scp-modal">
              <div className="scp-modal-head">
                <h2>{isEdit ? "✏️ Edit User" : "➕ Create User"}</h2>
                <button className="scp-modal-close" onClick={() => setShowForm(false)}>✕</button>
              </div>
              <div className="scp-modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="scp-form-grid">
                    <div className="scp-form-group">
                      <label>First Name</label>
                      <input name="name" value={formData.name || ""} onChange={handleChange} placeholder="John" />
                    </div>
                    <div className="scp-form-group">
                      <label>Last Name</label>
                      <input name="prenom" value={formData.prenom || ""} onChange={handleChange} placeholder="Doe" />
                    </div>
                    <div className="scp-form-group">
                      <label>Username</label>
                      <input name="username" value={formData.username || ""} onChange={handleChange} placeholder="johndoe" />
                    </div>
                    <div className="scp-form-group">
                      <label>Email</label>
                      <input type="email" name="email" value={formData.email || ""} onChange={handleChange} placeholder="john@email.com" />
                    </div>
                    {!isEdit && (
                      <div className="scp-form-group full">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password || ""} onChange={handleChange} placeholder="••••••••" />
                      </div>
                    )}
                    <div className="scp-form-group">
                      <label>Role</label>
                      <select name="role" value={formData.role || ""} onChange={handleChange}>
                        <option value="">Select Role</option>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div className="scp-form-group">
                      <label>Admin Access</label>
                      <select name="is_admin" value={formData.is_admin || 0} onChange={handleChange}>
                        <option value={0}>No</option>
                        <option value={1}>Yes</option>
                      </select>
                    </div>
                  </div>
                  <div className="scp-modal-actions">
                    <button type="button" className="btn-cancel-scp" onClick={() => setShowForm(false)}>Cancel</button>
                    <button type="submit" className="btn-submit-scp">{isEdit ? "Save Changes" : "Create User"}</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="scp-table-wrap">
          <div className="scp-table-header">
            <div className="dot" />
            <span>Users Directory</span>
          </div>
          <table className="scp-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Admin</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <div className="scp-empty">
                      <div className="scp-empty-icon">👥</div>
                      No users found.
                    </div>
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id}>
                    <td><span className="scp-id">#{user.id}</span></td>
                    <td>
                      <div className="scp-avatar-row">
                        <div className="scp-avatar">{getInitials(user.name, user.prenom)}</div>
                        <div>
                          <div className="scp-name">{user.name} {user.prenom}</div>
                          <div className="scp-username">@{user.username}</div>
                        </div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`scp-pill ${user.role === "admin" ? "admin" : "user"}`}>
                        {user.role === "admin" ? "⚙ " : "👤 "}{user.role}
                      </span>
                    </td>
                    <td>
                      {user.is_admin
                        ? <span className="scp-admin-yes">✅ Yes</span>
                        : <span className="scp-admin-no">No</span>}
                    </td>
                    <td>
                      <div className="scp-actions">
                        <button className="btn-edit-scp" onClick={() => handleEditClick(user)}>Edit</button>
                        <button className="btn-delete-scp" onClick={() => handleDelete(user.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}