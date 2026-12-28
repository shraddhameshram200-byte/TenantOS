
import { useLocation } from "react-router-dom";

function Topbar() {
  const location = useLocation();

  const pageNames = {
    "/dashboard": "Dashboard",
    "/organizations": "Organizations",
    "/users": "Employees",
    "/roles": "Roles & Permissions",
    "/settings": "Settings",
  };

  const pageTitle = pageNames[location.pathname] || "Dashboard";

  return (
    <div className="topbar">
      <h2>{pageTitle}</h2>

      <div className="topbar-right">
        <span>Welcome!</span>
        <div className="profile-circle">S</div>
      </div>
    </div>
  );
}

export default Topbar;
