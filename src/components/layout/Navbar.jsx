import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import './Navbar.css';

export const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="icon-btn mobile-menu-btn">
          <Menu size={20} />
        </button>
        <h2 className="page-title">WorkSphere</h2>
      </div>
      
      <div className="navbar-right">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search employees, skills, projects..." className="search-input" />
        </div>
        
        <button className="icon-btn notification-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
      </div>
    </header>
  );
};
