import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, Calendar, PlusCircle, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const userString = localStorage.getItem('currentUser');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Calendar size={24} />
        <span>EventHub</span>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
          <Home size={18} />
          <span>Dashboard</span>
        </Link>
        <Link to="/events" className={`nav-link ${isActive('/events') ? 'active' : ''}`}>
          <Calendar size={18} />
          <span>Events</span>
        </Link>
        {user?.role === 'ORGANIZER' && (
          <Link to="/create-event" className={`nav-link ${isActive('/create-event') ? 'active' : ''}`}>
            <PlusCircle size={18} />
            <span>Create</span>
          </Link>
        )}
      </div>

      <div className="navbar-user">
        <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
          <div className="navbar-username" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={18} />
            <span>{user?.name}</span>
            <span className={`badge ${user?.role === 'ADMIN' ? 'badge-admin' : user?.role === 'ORGANIZER' ? 'badge-organizer' : 'badge-student'}`} style={{ fontSize: '0.6rem' }}>
              {user?.role}
            </span>
          </div>
        </Link>
        <button onClick={handleLogout} className="btn-logout" title="Logout">
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
