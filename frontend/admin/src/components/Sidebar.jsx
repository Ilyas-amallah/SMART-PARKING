import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/parks">Parks</Link>
      <Link to="/users">Users</Link>
      <Link to="/messages">Messages</Link>
      <Link to="/payments">Payments</Link>
    </div>
  );
}

export default Sidebar;