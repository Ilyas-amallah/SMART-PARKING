import { Link } from "react-router-dom";
import "../styles/admin.css";

function AdminLayout({ children }) {
  return (
    <div>

      {/* 🔝 NAVBAR */}
      <div className="navbar">
        <div className="logo">Smart Parking</div>

        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/users">Users</Link>
          <Link to="/parks">Parks</Link>
        </div>
      </div>

      {/* 📄 CONTENT */}
      <div className="content">
        {children}
      </div>

    </div>
  );
}

export default AdminLayout;