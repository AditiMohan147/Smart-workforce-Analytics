import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, Menu, BookOpen, Award, Megaphone, Briefcase, Check, X } from 'lucide-react';
import './Navbar.css';

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: 'training',
    title: 'Training Reminder',
    message: 'Data Security Essentials is due in 3 days.',
    time: '2 hours ago',
    unread: true,
    icon: <BookOpen size={16} />
  },
  {
    id: 2,
    type: 'certification',
    title: 'Certification Expiry',
    message: 'AWS Cloud Practitioner expires on Aug 15.',
    time: 'Yesterday',
    unread: true,
    icon: <Award size={16} />
  },
  {
    id: 3,
    type: 'announcement',
    title: 'Manager Announcement',
    message: 'Townhall meeting moved to 3 PM this Friday.',
    time: 'Yesterday',
    unread: true,
    icon: <Megaphone size={16} />
  },
  {
    id: 4,
    type: 'project',
    title: 'Project Update',
    message: 'You have been assigned to Project Phoenix.',
    time: '2 days ago',
    unread: false,
    icon: <Briefcase size={16} />
  }
];

export const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const handleRemoveNotification = (e, id) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'training': return 'var(--color-primary)';
      case 'certification': return 'var(--status-warning)';
      case 'announcement': return 'var(--status-info)';
      case 'project': return 'var(--status-success)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="icon-btn mobile-menu-btn">
          <Menu size={20} />
        </button>
        <h2 className="page-title">Smart Workforce</h2>
      </div>
      
      <div className="navbar-right">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search employees, skills, projects..." className="search-input" />
        </div>
        
        <div className="notification-wrapper" ref={dropdownRef}>
          <button 
            className={`icon-btn notification-btn ${isDropdownOpen ? 'active' : ''}`}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>

          {isDropdownOpen && (
            <div className="notification-dropdown animate-fade-in">
              <div className="dropdown-header">
                <h3 className="m-0 text-md">Notifications</h3>
                {unreadCount > 0 && (
                  <button className="btn-link text-xs" onClick={handleMarkAllRead}>
                    <Check size={12} className="mr-xs inline" /> Mark all as read
                  </button>
                )}
              </div>
              
              <div className="dropdown-body">
                {notifications.length === 0 ? (
                  <div className="empty-notifications">
                    <Bell size={32} className="opacity-20 mb-sm" />
                    <p className="m-0">You're all caught up!</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div key={notif.id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
                      <div 
                        className="notification-icon-wrapper"
                        style={{ color: getNotificationColor(notif.type), backgroundColor: `${getNotificationColor(notif.type)}20` }}
                      >
                        {notif.icon}
                      </div>
                      <div className="notification-content">
                        <h4 className="notification-title">{notif.title}</h4>
                        <p className="notification-message">{notif.message}</p>
                        <span className="notification-time">{notif.time}</span>
                      </div>
                      <button 
                        className="notification-close-btn"
                        onClick={(e) => handleRemoveNotification(e, notif.id)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="dropdown-footer">
                <button className="btn-link text-sm w-full text-center p-sm">View All Notifications</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
