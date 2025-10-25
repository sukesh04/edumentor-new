import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Nav: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth() || { user: null, logout: async () => {} };

  return (
    <nav className="navbar">
      <div className="nav-container container">
        <Link to="/" className="nav-brand">
          <i className="fas fa-graduation-cap"></i>
          <span>EduMentor</span>
        </Link>

        <div className={`nav-toggle ${open ? 'open' : ''}`} id="mobile-menu" onClick={() => setOpen(o => !o)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <ul className={`nav-menu ${open ? 'active' : ''}`} id="nav-menu">
          <li className="nav-item"><Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link></li>
          <li className="nav-item"><Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link></li>
          <li className="nav-item"><Link to="/modules" className={`nav-link ${isActive('/modules') ? 'active' : ''}`}>FIP Modules</Link></li>
          <li className="nav-item"><Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>Dashboard</Link></li>
          <li className="nav-item"><Link to="/resources" className={`nav-link ${isActive('/resources') ? 'active' : ''}`}>Resources</Link></li>
          <li className="nav-item"><Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link></li>
          <li className="nav-item auth-buttons">
            {!user ? (
              <>
                <Link to="/login" className="nav-link login-btn">Login</Link>
                <Link to="/register" className="nav-link register-btn">Register</Link>
              </>
            ) : (
              <button className="nav-link logout-btn" onClick={async () => { await logout(); }}>Logout</button>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
