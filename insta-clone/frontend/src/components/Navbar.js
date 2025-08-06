import React from 'react';
import './css/Navbar.css';
import logo from '../assets/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext'; // Adjust path if needed

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();  
    navigate('/login');
  };

  return (
    <div className='navbar'>
      <img src={logo} alt="Instagram Logo" className='logo' />
      <ul className='nav-links'>
        {isAuthenticated ? (
          <>
            <li><Link to={`/profile/${user?._id}`}>Profile</Link></li>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/NewPost">New Post</Link></li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </div>
  );
}
