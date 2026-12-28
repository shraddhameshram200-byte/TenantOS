
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "▦" },
    { name: "Organizations", path: "/organizations", icon: "▣" },
    { name: "Employees", path: "/employees", icon: "♙" },
    { name: "Users", path: "/users", icon: "♧" },
    { name: "Roles", path: "/roles", icon: "♜" },
    { name: "Permissions", path: "/permissions", icon: "◈" },
    { name: "Settings", path: "/settings", icon: "⚙" }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">T</div>
        <div>
          <h2>TenantOS</h2>
          <span>Workspace Platform</span>
        </div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
            <span className="nav-arrow">›</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="status-dot"></div>
        <span>System Operational</span>
      </div>
    </aside>
  );
}

export default Sidebar;
