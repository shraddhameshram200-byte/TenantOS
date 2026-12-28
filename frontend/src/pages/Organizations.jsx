
import { useState } from "react";

function Organizations() {
  const [organizations, setOrganizations] = useState([
    {
      id: "ORG-001",
      name: "Company Workspace",
      workspace: window.location.hostname.split(".")[0],
      status: "Active",
      employees: 0,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    if (editId) {
      setOrganizations((prev) =>
        prev.map((org) =>
          org.id === editId
            ? {
                ...org,
                name: companyName,
                workspace: companyName.toLowerCase().trim().replace(/\s+/g, "-"),
              }
            : org
        )
      );
    } else {
      const newOrganization = {
        id: `ORG-${String(Date.now()).slice(-6)}`,
        name: companyName,
        workspace: companyName.toLowerCase().trim().replace(/\s+/g, "-"),
        status: "Active",
        employees: 0,
      };

      setOrganizations((prev) => [...prev, newOrganization]);
    }

    setCompanyName("");
    setEditId(null);
    setShowForm(false);
  }

  function handleEdit(org) {
    setCompanyName(org.name);
    setEditId(org.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this organization?")) {
      setOrganizations((prev) =>
        prev.filter((org) => org.id !== id)
      );
    }
  }

  function toggleStatus(id) {
    setOrganizations((prev) =>
      prev.map((org) =>
        org.id === id
          ? {
              ...org,
              status: org.status === "Active" ? "Inactive" : "Active",
            }
          : org
      )
    );
  }

  const filteredOrganizations = organizations.filter((org) =>
    `${org.name} ${org.workspace} ${org.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-content">

      <div className="page-heading">
        <div>
          <h1>Organization Management</h1>
          <p>Manage and monitor all your company workspaces.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setShowForm(!showForm);
            setCompanyName("");
            setEditId(null);
          }}
        >
          + Add Organization
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="dashboard-cards">

        <div className="card">
          <span>Total Organizations</span>
          <h2>{organizations.length}</h2>
          <p>Registered workspaces</p>
        </div>

        <div className="card">
          <span>Active Organizations</span>
          <h2>
            {organizations.filter((o) => o.status === "Active").length}
          </h2>
          <p>Currently active</p>
        </div>

        <div className="card">
          <span>Inactive Organizations</span>
          <h2>
            {organizations.filter((o) => o.status === "Inactive").length}
          </h2>
          <p>Currently inactive</p>
        </div>

      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <form onSubmit={handleSubmit} className="organization-form">
          <h2>{editId ? "Edit Organization" : "Add New Organization"}</h2>

          <label>Company Name</label>

          <input
            type="text"
            placeholder="Enter company name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            required
          />

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              {editId ? "Update Organization" : "Save Organization"}
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setShowForm(false);
                setCompanyName("");
                setEditId(null);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* ORGANIZATION TABLE */}
      <div className="organization-table-card">

        <div className="table-heading">
          <div>
            <h2>All Organizations</h2>
            <p>View and manage registered organizations.</p>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search organizations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-scroll">
          <table className="organization-table">

            <thead>
              <tr>
                <th>Organization</th>
                <th>Organization ID</th>
                <th>Workspace</th>
                <th>Employees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrganizations.length > 0 ? (
                filteredOrganizations.map((org) => (
                  <tr key={org.id}>
                    <td>
                      <strong>{org.name}</strong>
                    </td>

                    <td>{org.id}</td>

                    <td>{org.workspace}</td>

                    <td>{org.employees}</td>

                    <td>
                      <span
                        className={
                          org.status === "Active"
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {org.status}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(org)}
                        >
                          Edit
                        </button>

                        <button
                          className="status-btn"
                          onClick={() => toggleStatus(org.id)}
                        >
                          {org.status === "Active" ? "Disable" : "Activate"}
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(org.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-message">
                    No organizations found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default Organizations;
