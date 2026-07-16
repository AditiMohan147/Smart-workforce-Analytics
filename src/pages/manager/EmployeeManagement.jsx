import React, { useState, useMemo } from 'react';
import { Search, Filter, X, ChevronRight, Mail, MessageSquare, MapPin, Award, Layers, Calendar } from 'lucide-react';
import { Timeline } from '../../components/ui/Timeline';
import './EmployeeManagement.css';

// Mock Data
const mockEmployees = [
  { 
    id: 1, name: 'Alice Smith', role: 'Frontend Developer', department: 'Engineering', status: 'Available', avatar: 'AS',
    email: 'alice.smith@smartworkforce.com', location: 'New York, USA',
    project: 'Project Phoenix', joinDate: 'Jan 2023',
    skills: ['React', 'JavaScript', 'CSS', 'UI/UX'],
    certs: ['AWS Cloud Practitioner (Valid)', 'React Advanced Concepts (Valid)'],
    timeline: [
      { id: 1, type: 'promotion', title: 'Promoted to Senior Frontend Dev', date: 'Jan 15, 2026', description: 'Recognized for excellent leadership in Project Phoenix.' },
      { id: 2, type: 'award', title: 'Employee of the Month', date: 'Dec 2025', description: 'Outstanding contribution to Q4 deliverables.' }
    ]
  },
  { 
    id: 2, name: 'Bob Johnson', role: 'Backend Developer', department: 'Engineering', status: 'On Leave', avatar: 'BJ',
    email: 'bob.johnson@smartworkforce.com', location: 'London, UK',
    project: 'Core API V2', joinDate: 'Mar 2021',
    skills: ['Node.js', 'Python', 'MongoDB', 'Docker'],
    certs: ['AWS Certified Solutions Architect (Valid)'],
    timeline: [
      { id: 1, type: 'training', title: 'Completed Advanced Docker Training', date: 'Feb 10, 2026' },
      { id: 2, type: 'project', title: 'Core API V1 Release', date: 'Nov 2025' }
    ]
  },
  { 
    id: 3, name: 'Charlie Davis', role: 'UX Designer', department: 'Design', status: 'Working from Home', avatar: 'CD',
    email: 'charlie.davis@smartworkforce.com', location: 'San Francisco, USA',
    project: 'Mobile App Redesign', joinDate: 'Jun 2024',
    skills: ['Figma', 'User Research', 'Prototyping'],
    certs: ['Google UX Design Professional Certificate'],
    timeline: []
  },
  { 
    id: 4, name: 'Diana Evans', role: 'Product Manager', department: 'Product', status: 'In a Meeting', avatar: 'DE',
    email: 'diana.evans@smartworkforce.com', location: 'Toronto, Canada',
    project: 'Strategic Roadmap 2027', joinDate: 'Feb 2020',
    skills: ['Agile', 'Scrum', 'Roadmapping', 'Jira'],
    certs: ['Certified Scrum Professional (CSP)', 'Pragmatic Certified Product Manager'],
    timeline: [
      { id: 1, type: 'promotion', title: 'Promoted to Lead PM', date: 'Mar 2025' }
    ]
  },
  { 
    id: 5, name: 'Ethan Foster', role: 'QA Engineer', department: 'Engineering', status: 'Available', avatar: 'EF',
    email: 'ethan.foster@smartworkforce.com', location: 'Remote',
    project: 'Automation Suite', joinDate: 'Aug 2025',
    skills: ['Selenium', 'Jest', 'Cypress'],
    certs: [],
    timeline: []
  }
];

export const EmployeeManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  const departments = ['All', ...Array.from(new Set(mockEmployees.map(e => e.department)))];
  const statuses = ['All', ...Array.from(new Set(mockEmployees.map(e => e.status)))];

  const filteredEmployees = useMemo(() => {
    return mockEmployees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            emp.role.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
      const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [searchTerm, departmentFilter, statusFilter]);

  const closeDrawer = () => {
    setSelectedEmployee(null);
    setActiveTab('profile'); // reset tab on close
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Available': return 'bg-success';
      case 'On Leave': return 'bg-gray';
      case 'Working from Home': return 'bg-primary';
      case 'In a Meeting': return 'bg-warning';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className={`employee-management-page ${selectedEmployee ? 'drawer-open' : ''} fade-in`}>
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color">Employee Management</h1>
        <p className="text-secondary mt-sm">Search, filter, and view detailed information for all team members.</p>
      </div>

      {/* Search and Filters */}
      <div className="controls-section mb-xl">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by name or role..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filters">
          <div className="filter-group">
            <Filter size={18} className="filter-icon" />
            <select 
              value={departmentFilter} 
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="filter-select"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Employee Grid */}
      <div className="directory-grid">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map(emp => (
            <div 
              key={emp.id} 
              className={`directory-card ${selectedEmployee?.id === emp.id ? 'selected' : ''}`}
              onClick={() => setSelectedEmployee(emp)}
            >
              <div className="card-top">
                <div className="emp-avatar">{emp.avatar}</div>
                <div className="status-indicator-wrapper" title={emp.status}>
                  <span className={`status-dot ${getStatusColor(emp.status)}`}></span>
                </div>
              </div>
              <div className="card-content">
                <h3 className="emp-name">{emp.name}</h3>
                <p className="emp-role">{emp.role}</p>
                <p className="emp-dept">{emp.department}</p>
              </div>
              <div className="card-actions">
                <button className="btn-link text-sm flex items-center gap-xs text-primary-color">
                  View Details <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results col-span-full">
            <p>No employees found matching the filters.</p>
          </div>
        )}
      </div>

      {/* Side Drawer */}
      <div className={`emp-drawer ${selectedEmployee ? 'open' : ''}`}>
        {selectedEmployee && (
          <>
            <div className="drawer-header">
              <div className="flex items-center gap-md">
                <div className="drawer-avatar">{selectedEmployee.avatar}</div>
                <div>
                  <h2 className="m-0 text-xl font-bold">{selectedEmployee.name}</h2>
                  <p className="m-0 text-secondary">{selectedEmployee.role}</p>
                </div>
              </div>
              <button className="icon-btn close-drawer" onClick={closeDrawer}><X size={24} /></button>
            </div>

            <div className="drawer-tabs">
              <button 
                className={`drawer-tab ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                Profile
              </button>
              <button 
                className={`drawer-tab ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                Skills & Certs
              </button>
              <button 
                className={`drawer-tab ${activeTab === 'timeline' ? 'active' : ''}`}
                onClick={() => setActiveTab('timeline')}
              >
                Timeline
              </button>
            </div>

            <div className="drawer-content">
              {activeTab === 'profile' && (
                <div className="tab-pane animate-fade-in">
                  <div className="info-group">
                    <h4 className="info-label">Contact Information</h4>
                    <p className="flex items-center gap-sm mb-sm"><Mail size={16} className="text-secondary"/> {selectedEmployee.email}</p>
                    <p className="flex items-center gap-sm"><MapPin size={16} className="text-secondary"/> {selectedEmployee.location}</p>
                  </div>
                  
                  <div className="info-group">
                    <h4 className="info-label">Current Status</h4>
                    <div className="flex items-center gap-sm">
                      <span className={`status-dot ${getStatusColor(selectedEmployee.status)}`}></span>
                      <span>{selectedEmployee.status}</span>
                    </div>
                  </div>

                  <div className="info-group">
                    <h4 className="info-label">Assignment</h4>
                    <p><strong>Department:</strong> {selectedEmployee.department}</p>
                    <p><strong>Current Project:</strong> {selectedEmployee.project}</p>
                    <p><strong>Joined:</strong> {selectedEmployee.joinDate}</p>
                  </div>

                  <div className="drawer-actions mt-xl flex gap-md">
                    <button className="btn btn-primary flex-1 flex justify-center items-center gap-sm"><MessageSquare size={18}/> Message</button>
                    <button className="btn btn-outline flex-1 flex justify-center items-center gap-sm"><Calendar size={18}/> Schedule</button>
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="tab-pane animate-fade-in">
                  <div className="info-group mb-xl">
                    <h4 className="info-label flex items-center gap-sm mb-md"><Layers size={18}/> Top Skills</h4>
                    <div className="flex flex-wrap gap-sm">
                      {selectedEmployee.skills.map((skill, idx) => (
                        <span key={idx} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="info-group">
                    <h4 className="info-label flex items-center gap-sm mb-md"><Award size={18}/> Certifications</h4>
                    {selectedEmployee.certs.length > 0 ? (
                      <ul className="cert-list">
                        {selectedEmployee.certs.map((cert, idx) => (
                          <li key={idx} className="cert-item">{cert}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-secondary text-sm italic">No certifications uploaded.</p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="tab-pane animate-fade-in">
                  <h4 className="info-label mb-lg">Employee Journey</h4>
                  <Timeline events={selectedEmployee.timeline} />
                </div>
              )}
            </div>
          </>
        )}
      </div>
      
      {/* Drawer Overlay for Mobile/Smaller Screens */}
      {selectedEmployee && <div className="drawer-overlay" onClick={closeDrawer}></div>}
    </div>
  );
};
