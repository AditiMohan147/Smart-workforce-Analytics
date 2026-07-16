import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck,
  Grid,
  X,
  Box,
  Heart,
  Briefcase,
  TrendingUp,
  Award,
  BookOpen,
  Calendar,
  Layers,
  MapPin,
  MessageSquare,
  Users as UsersIcon,
  LogOut,
  Gift,
  PieChart,
  Lightbulb,
  Bell,
  ShieldAlert
} from 'lucide-react';
import './Sidebar.css';

const employeeNavItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/profile', label: 'My Profile', icon: <Users size={20} /> },
  { path: '/availability', label: 'Availability', icon: <UserCheck size={20} /> },
];

const employeeMoreModules = [
  { path: '/opportunities', label: 'Internal Opportunity Marketplace', icon: <Briefcase size={24} /> },
  { path: '/assets', label: 'Asset Management', icon: <Box size={24} /> },
  { path: '/certs', label: 'Certifications', icon: <Award size={24} /> },
  { path: '/training', label: 'Training', icon: <TrendingUp size={24} /> },
  { path: '/recognition', label: 'Recognition', icon: <Heart size={24} /> },
  { path: '/knowledge', label: 'Knowledge Sharing', icon: <BookOpen size={24} /> },
  { path: '/mood', label: 'Mood Check', icon: <MessageSquare size={24} /> },
  { path: '/timeline', label: 'Timeline', icon: <Layers size={24} /> },
  { path: '/schedule', label: 'Shift Schedule', icon: <Calendar size={24} /> },
  { path: '/seats', label: 'Seat Information', icon: <MapPin size={24} /> },
  { path: '/ideas', label: 'Ideas Portal', icon: <Lightbulb size={24} /> },
  { path: '/visitors', label: 'Visitor Management', icon: <UsersIcon size={24} /> },
];

const managerNavItems = [
  { path: '/manager/dashboard', label: 'Manager Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/manager/employees', label: 'Employee Management', icon: <Users size={20} /> },
  { path: '/manager/skills', label: 'Skill Inventory', icon: <Award size={20} /> },
];

const managerMoreModules = [
  { path: '/manager/availability', label: 'Availability Engine', icon: <UserCheck size={24} /> },
  { path: '/manager/opportunities', label: 'Opportunity Marketplace', icon: <Briefcase size={24} /> },
  { path: '/manager/backup-recs', label: 'Backup Employee Recs', icon: <UsersIcon size={24} /> },
  { path: '/manager/assets', label: 'Asset Management', icon: <Box size={24} /> },
  { path: '/manager/certs', label: 'Certification Tracker', icon: <Award size={24} /> },
  { path: '/manager/training', label: 'Training Recommendations', icon: <TrendingUp size={24} /> },
  { path: '/manager/recognition', label: 'Recognition Management', icon: <Heart size={24} /> },
  { path: '/manager/knowledge', label: 'Knowledge Portal', icon: <BookOpen size={24} /> },
  { path: '/manager/mood', label: 'Mood Analytics', icon: <MessageSquare size={24} /> },
  { path: '/manager/schedule', label: 'Shift Planner', icon: <Calendar size={24} /> },
  { path: '/manager/seats', label: 'Office Seat Management', icon: <MapPin size={24} /> },
  { path: '/manager/ideas', label: 'Employee Ideas', icon: <Lightbulb size={24} /> },
  { path: '/manager/visitors', label: 'Visitor Management', icon: <UsersIcon size={24} /> },
  { path: '/manager/analytics', label: 'Analytics Dashboard', icon: <PieChart size={24} /> },
];

export const Sidebar = ({ userRole }) => {
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
  const navigate = useNavigate();

  const isManager = userRole === 'Manager';
  const activeNavItems = isManager ? managerNavItems : employeeNavItems;
  const activeMoreModules = isManager ? managerMoreModules : employeeMoreModules;

  const handleModuleClick = (path) => {
    setIsMoreModalOpen(false);
    navigate(path);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">SW</div>
          <span className="logo-text">Smart Workforce</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {activeNavItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
        
        <button className="nav-item more-modules-btn" onClick={() => setIsMoreModalOpen(true)}>
          <Layers size={20} />
          <span className="nav-label">{isManager ? 'Manager Hub' : 'Workforce Hub'}</span>
        </button>

        {!isManager && (
          <NavLink 
            to="/leave-exit"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <LogOut size={20} />
            <span className="nav-label">Leave & Exit</span>
          </NavLink>
        )}

        {isManager && (
          <NavLink 
            to="/manager/exit"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <LogOut size={20} />
            <span className="nav-label">Exit Management</span>
          </NavLink>
        )}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-mini-profile">
          <div className="avatar">{isManager ? 'AS' : 'JD'}</div>
          <div className="user-info">
            <p className="user-name">{isManager ? 'Alice Smith' : 'John Doe'}</p>
            <p className="user-role">{isManager ? 'Engineering Manager' : 'Software Engineer'}</p>
          </div>
        </div>
      </div>

      {isMoreModalOpen && (
        <div className="modules-modal-overlay">
          <div className="modules-modal-content">
            <div className="modules-modal-header">
              <h2>{isManager ? 'Manager Features' : 'More Features'}</h2>
              <button className="icon-btn" onClick={() => setIsMoreModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modules-grid">
              {activeMoreModules.map((mod, idx) => (
                <div key={idx} className="module-card" onClick={() => handleModuleClick(mod.path)}>
                  <div className="module-icon-wrapper">
                    {mod.icon}
                  </div>
                  <span className="module-name">{mod.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
