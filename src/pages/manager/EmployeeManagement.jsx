import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ChevronRight, Mail, MapPin, Award, Calendar } from 'lucide-react';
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
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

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
    <div className={`employee-management-page fade-in`}>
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
              className="directory-card hover-lift"
              onClick={() => navigate(`/manager/employees/${emp.id}`, { state: { employee: emp } })}
              style={{ cursor: 'pointer' }}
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
                <button className="btn btn-outline w-full justify-center text-sm flex items-center gap-xs">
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
    </div>
  );
};
