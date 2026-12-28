
import { useState } from "react";

function Settings() {
  const [company, setCompany] = useState("TenantOS Company");
  const [email, setEmail] = useState("admin@tenantos.com");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [saved, setSaved] = useState(false);

  function saveSettings(e) {
    e.preventDefault();
    setSaved(true);
  }

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your company workspace settings.</p>
        </div>
      </div>

      <div className="employee-form">
        <h2>General Settings</h2>

        <form onSubmit={saveSettings}>
          <label>Company Name</label>
          <input
            type="text"
            value={company}
            onChange={e => {
              setCompany(e.target.value);
              setSaved(false);
            }}
            required
          />

          <label>Admin Email</label>
          <input
            type="email"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setSaved(false);
            }}
            required
          />

          <label>Timezone</label>
          <select
            value={timezone}
            onChange={e => {
              setTimezone(e.target.value);
              setSaved(false);
            }}
          >
            <option value="Asia/Kolkata">India (IST)</option>
            <option value="Asia/Dubai">Dubai</option>
            <option value="Europe/London">London</option>
            <option value="America/New_York">New York</option>
          </select>

          <button type="submit" className="primary-btn">
            Save Settings
          </button>

          {saved && (
            <p style={{ color: "green" }}>
              Settings saved successfully!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Settings;
