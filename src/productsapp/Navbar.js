import React from 'react';
import { Link } from 'react-router-dom';
import './Styles/Navbar.css';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">MohammadShop</Link>
      <div className="nav-actions">
        {user ? (
          <>
            <div className="nav-welcome">
              Welcome, <strong>{user.usernames}</strong>
              <span className={`role-badge ${user.user_type === 'admin' ? 'admin' : 'user'}`}>
                {user.user_type === 'admin' ? 'Admin' : 'User'}
              </span>
              <button onClick={onLogout} className="nav-button">
              Logout
             </button>
            </div>
            {/* Optional Admin Panel Link: Uncomment if needed */}
            {/* {user.user_type === 'admin' && (
              <Link to="/admin" className="nav-link">Admin Panel</Link>
            )} */}
            {/*<button onClick={onLogout} className="nav-button">
              Logout
            </button>*/}
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/signup" className="nav-link">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}



