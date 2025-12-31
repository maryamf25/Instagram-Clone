// src/components/Sidebar.js
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './css/Sidebar.css';
import { FaHome, FaSearch, FaRegCompass, FaEnvelope, FaUserCircle, FaPlusSquare, FaPowerOff, FaBell } from 'react-icons/fa';
import { useAuth } from '../context/authContext';
import logo from '../assets/logo.png';

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const navLinks = [
    { label: 'Home', icon: <FaHome />, path: '/' },
    { label: 'New Post', icon: <FaPlusSquare />, path: '/NewPost' },
    { label: 'Search', icon: <FaSearch />, path: '/search' },
    { label: 'Explore', icon: <FaRegCompass />, path: '/explore' },
    { label: 'Messages', icon: <FaEnvelope />, path: '/messages' },
    { label: 'Profile', icon: <FaUserCircle />, path: `/profile/${user?._id}` },
    { label: 'Notifications', icon: <FaBell />, path: '/notifications' },
    { label: 'Logout', icon: <FaPowerOff />, action: handleLogout },

  ];

  return (
    <div className="sidebar">
      <img
        src={logo} 
        alt="Instagram Logo"
        className="sidebar-logo"
      />
      <nav className="nav">
        {navLinks.map((link) => (
          <Link
            to={link.path}
            key={link.label}
            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            <span className="icon">{link.icon}</span>
            <span className="label">{link.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
