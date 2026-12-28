
import { useState } from "react";

function Employees() {
  const [employees, setEmployees] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [designation, setDesignation] = useState("Employee");
  const [joiningDate, setJoiningDate] = useState("");

  function resetForm() {
    setName("");
    setEmail("");
    setDepartment("Engineering");
    setDesignation("Employee");
    setJoiningDate("");
    setEditId(null);
    setShowForm(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editId !== null) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editId
            ? {
                ...employee,
                name,
                email,
                department,
                designation,
                joiningDate,
              }
            : employee
        )
      );
    } else {
      const newEmployee = {
        id: `EMP-${String(Date.now()).slice(-6)}`,
        name,
        email,
        department,
        designation,
        joiningDate,
        status: "Active",
      };

      setEmployees((prev) => [...prev, newEmployee]);
    }

    resetForm();
  }

  function handleEdit(employee) {
    setEditId(employee.id);
    setName(employee.name);
    setEmail(employee.email);
    setDepartment(employee.department);
    setDesignation(employee.designation);
    setJoiningDate(employee.joiningDate);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    }
  }

  function toggleStatus(id) {
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === id
          ? {
              ...employee,
              status:
                employee.status === "Active" ? "Inactive" : "Active",
            }
          : employee
      )
    );
  }

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.id} ${employee.department} ${employee.designation}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveCount = employees.length - activeCount;

  return (
    <div className="dashboard-content">

      {/* HEADER */}
      <div className="page-heading">
        <div>
          <h1>Employee Management</h1>
          <p>Manage employees in your company workspace.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
            }
          }}
        >
          + Add Employee
        </button>
      </div>

      {/* STATISTICS */}
      <div className="dashboard-cards">

        <div className="card">
          <div className="card-top">
            <span>Total Employees</span>
            <span className="stat-icon blue">👥</span>
          </div>
          <h2>{employees.length}</h2>
          <p>Registered employees</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span>Active Employees</span>
            <span className="stat-icon green">✓</span>
          </div>
          <h2>{activeCount}</h2>
          <p>Currently active</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span>Inactive Employees</span>
            <span className="stat-icon orange">○</span>
          </div>
          <h2>{inactiveCount}</h2>
          <p>Currently inactive</p>
        </div>

      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <form className="employee-form" onSubmit={handleSubmit}>

          <h2>{editId ? "Edit Employee" : "Add New Employee"}</h2>

          <div className="employee-form-grid">

            <div>
              <label>Employee Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option>Engineering</option>
                <option>Human Resources</option>
                <option>Finance</option>
                <option>Marketing</option>
                <option>Sales</option>
                <option>Operations</option>
                <option>IT Support</option>
              </select>
            </div>

            <div>
              <label>Designation</label>
              <select
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              >
                <option>Employee</option>
                <option>Manager</option>
                <option>Team Lead</option>
                <option>Developer</option>
                <option>HR Executive</option>
                <option>Administrator</option>
              </select>
            </div>

            <div>
              <label>Joining Date</label>
              <input
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                required
              />
            </div>

          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              {editId ? "Update Employee" : "Save Employee"}
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>

        </form>
      )}

      {/* EMPLOYEE DIRECTORY */}
      <div className="organization-table-card">

        <div className="table-heading">
          <div>
            <h2>Employee Directory</h2>
            <p>View and manage all company employees.</p>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-scroll">

          <table className="organization-table">

            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Joining Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>

                    <td>
                      <strong>{employee.name}</strong>
                      <br />
                      <span className="employee-email">
                        {employee.email}
                      </span>
                    </td>

                    <td>{employee.id}</td>

                    <td>{employee.department}</td>

                    <td>{employee.designation}</td>

                    <td>{employee.joiningDate}</td>

                    <td>
                      <span
                        className={
                          employee.status === "Active"
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {employee.status}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="status-btn"
                          onClick={() => toggleStatus(employee.id)}
                        >
                          {employee.status === "Active"
                            ? "Disable"
                            : "Activate"}
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-message">
                    {search
                      ? "No matching employees found."
                      : "No employees added yet. Click Add Employee to get started."}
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

export default Employees;
