import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🏥 MEDIASSIST</h2>

      <nav>
        <ul>
          <li>
            <Link to="/dashboard">🧠 Dashboard</Link>
          </li>
          <li>
            <Link to="/patient-info">👤 New Patient</Link>
          </li>
          <li>
            <Link to="/previous-cases">📋 Previous Cases</Link>
          </li>
          <li>
            <Link to="/">🚪 Logout</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;