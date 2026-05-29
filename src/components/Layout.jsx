import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1 className="logo">HR Management</h1>
          <nav className="nav">
            <NavLink to="/employees" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Employees
            </NavLink>
            <NavLink to="/salary-stats" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Salary Stats
            </NavLink>
            <button type="button" className="btn btn-sm btn-ghost nav-logout" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
