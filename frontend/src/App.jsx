
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import MainLayout from './components/MainLayout';
import Organizations from './pages/Organizations';
import Dashboard from './components/Dashboard';
import Employees from './pages/Employees';
import Roles from './pages/Roles';
import Permissions from './pages/Permissions';
import Settings from './pages/Settings';

function TenantLogin() {
  const navigate = useNavigate();

  const host = window.location.host;
  const hostname = host.split(':')[0];

  let tenantName = null;

  if (hostname.endsWith('.tenantos.com')) {
    tenantName = hostname.split('.')[0];
  } else if (hostname.endsWith('.localhost')) {
    tenantName = hostname.split('.')[0];
  }

  function handleLogin(event) {
    event.preventDefault();
    if (tenantName) navigate('/dashboard');
  }

  return (
    <div className="tenant-container">
      {tenantName ? (
        <div className="login-card">
          <h1>TenantOS</h1>
          <h2>Welcome to {tenantName}</h2>
          <p>Secure company workspace login</p>

          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Enter your email" required />
            <input type="password" placeholder="Enter your password" required />
            <button type="submit">Login</button>
          </form>
        </div>
      ) : (
        <div className="login-card">
          <h1>TenantOS</h1>
          <h2>Tenant Not Identified</h2>
          <p>Please access TenantOS using your company subdomain.</p>
          <p>Example: company-a.localhost:5173</p>
        </div>
      )}
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="dashboard">
      <h1>{title}</h1>
      <p>Manage your {title.toLowerCase()} here.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TenantLogin />} />

        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/organizations" element={<Organizations />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/users" element={<Placeholder title="User Management" />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/permissions" element={<Permissions />} /> /
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
