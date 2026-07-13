import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Calendar, 
  Award, 
  BookOpen,
  PieChart
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/profile', label: 'My Profile', icon: <Users size={20} /> },
  { path: '/opportunities', label: 'Opportunities', icon: <Briefcase size={20} /> },
  { path: '/schedule', label: 'Schedule', icon: <Calendar size={20} /> },
  { path: '/recognition', label: 'Recognition', icon: <Award size={20} /> },
  { path: '/knowledge', label: 'Knowledge Base', icon: <BookOpen size={20} /> },
  { path: '/analytics', label: 'Analytics', icon: <PieChart size={20} /> },
];

export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">WS</div>
          <span className="logo-text">WorkSphere</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-mini-profile">
          <div className="avatar">JD</div>
          <div className="user-info">
            <p className="user-name">John Doe</p>
            <p className="user-role">Software Engineer</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
