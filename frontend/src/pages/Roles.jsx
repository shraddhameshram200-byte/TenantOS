
import { useState } from "react";

function Roles() {
  const [roles, setRoles] = useState([
    { id: 1, name: "Admin", description: "Full access to the organization" },
    { id: 2, name: "Manager", description: "Manage employees and operations" },
    { id: 3, name: "Employee", description: "Basic workspace access" }
  ]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  function saveRole(e) {
    e.preventDefault();

    if (!name.trim()) return;

    if (editId !== null) {
      setRoles(roles.map(role =>
        role.id === editId
          ? { ...role, name, description }
          : role
      ));
    } else {
      setRoles([
        ...roles,
        { id: Date.now(), name, description }
      ]);
    }

    setName("");
    setDescription("");
    setEditId(null);
    setShowForm(false);
  }

  function editRole(role) {
    setName(role.name);
    setDescription(role.description);
    setEditId(role.id);
    setShowForm(true);
  }

  function deleteRole(id) {
    if (window.confirm("Delete this role?")) {
      setRoles(roles.filter(role => role.id !== id));
    }
  }

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Role Management</h1>
          <p>Create and manage workspace roles.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setName("");
            setDescription("");
            setEditId(null);
            setShowForm(true);
          }}
        >
          + Add Role
        </button>
      </div>

      {showForm && (
        <form onSubmit={saveRole} className="employee-form">
          <h2>{editId !== null ? "Edit Role" : "Add New Role"}</h2>

          <input
            type="text"
            placeholder="Role Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Role Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <button type="submit" className="primary-btn">
            Save Role
          </button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="employee-list">
        {roles.map(role => (
          <div className="employee-card" key={role.id}>
            <div>
              <h3>{role.name}</h3>
              <p>{role.description}</p>
            </div>

            <div>
              <button onClick={() => editRole(role)}>
                Edit
              </button>

              <button onClick={() => deleteRole(role.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Roles;
