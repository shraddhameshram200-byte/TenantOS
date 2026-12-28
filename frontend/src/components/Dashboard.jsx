
function Dashboard() {
  return (
    <div className="dashboard-content">

      {/* PAGE HEADER */}
      <div className="page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's your workspace overview.</p>
        </div>

        <span className="workspace-badge">
          ● Workspace Active
        </span>
      </div>

      {/* WELCOME BANNER */}
      <div className="welcome-banner">
        <div>
          <h2>Welcome to TenantOS 👋</h2>
          <p>
            Manage your organizations, employees, users and access
            permissions from one place.
          </p>
        </div>
        <div className="welcome-symbol">T</div>
      </div>

      {/* STATISTICS */}
      <div className="dashboard-cards">

        <div className="card">
          <div className="card-top">
            <span>Total Employees</span>
            <span className="stat-icon blue">👥</span>
          </div>
          <h2>0</h2>
          <p>Registered employees</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span>Organizations</span>
            <span className="stat-icon purple">🏢</span>
          </div>
          <h2>1</h2>
          <p>Company workspace</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span>Active Users</span>
            <span className="stat-icon green">✓</span>
          </div>
          <h2>0</h2>
          <p>Currently active users</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span>Roles</span>
            <span className="stat-icon orange">🔐</span>
          </div>
          <h2>0</h2>
          <p>Configured roles</p>
        </div>

      </div>

      {/* LOWER SECTION */}
      <div className="dashboard-bottom">

        <div className="activity-section">
          <h2>Recent Activity</h2>

          <div className="activity-item">
            <span>🏢</span>
            <div>
              <h4>Organization Workspace Created</h4>
              <p>TenantOS workspace is ready.</p>
            </div>
          </div>

          <div className="activity-item">
            <span>👤</span>
            <div>
              <h4>Employee Management</h4>
              <p>Employee management module is ready to configure.</p>
            </div>
          </div>

          <div className="activity-item">
            <span>🔐</span>
            <div>
              <h4>Access Management</h4>
              <p>Roles and permissions section is available.</p>
            </div>
          </div>
        </div>

        <div className="workspace-info">
          <h2>Workspace Information</h2>

          <div className="info-row">
            <span>Platform</span>
            <strong>TenantOS</strong>
          </div>

          <div className="info-row">
            <span>Workspace Type</span>
            <strong>Multi-Tenant SaaS</strong>
          </div>

          <div className="info-row">
            <span>Security</span>
            <strong className="security-status">Protected</strong>
          </div>

          <div className="info-row">
            <span>Status</span>
            <strong className="security-status">Active</strong>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
