
import { useState } from "react";

function Permissions() {
  const [access, setAccess] = useState({
    Admin: {
      Dashboard: true,
      Employees: true,
      Organizations: true,
      Reports: true,
      Settings: true
    },
    Manager: {
      Dashboard: true,
      Employees: true,
      Organizations: false,
      Reports: true,
      Settings: false
    },
    Employee: {
      Dashboard: true,
      Employees: false,
      Organizations: false,
      Reports: false,
      Settings: false
    }
  });

  const modules = [
    "Dashboard",
    "Employees",
    "Organizations",
    "Reports",
    "Settings"
  ];

  function togglePermission(role, module) {
    setAccess({
      ...access,
      [role]: {
        ...access[role],
        [module]: !access[role][module]
      }
    });
  }

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Permission Management</h1>
          <p>Control module access for each workspace role.</p>
        </div>
      </div>

      <div className="employee-list">
        {Object.keys(access).map(role => (
          <div className="employee-card" key={role}>
            <div>
              <h2>{role}</h2>
              <p>Manage permissions for {role} role.</p>

              {modules.map(module => (
                <div key={module} style={{ margin: "12px 0" }}>
                  <label>
                    <input
                      type="checkbox"
                      checked={access[role][module]}
                      onChange={() => togglePermission(role, module)}
                    />
                    {" "}{module} Access
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Permissions;
