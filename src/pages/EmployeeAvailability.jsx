import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter,
  CheckCircle,
  Clock,
  Home,
  Calendar,
  BookOpen,
  Plane,
  MoreVertical,
  Mail,
  MessageSquare
} from 'lucide-react';
import { ChatModal } from '../components/ui/ChatModal';
import './EmployeeAvailability.css';

// Mock Data
const mockEmployees = [
  { id: 1, name: 'Alice Smith', role: 'Frontend Developer', department: 'Engineering', status: 'Available', freeTime: '4 hours remaining', avatar: 'AS' },
  { id: 2, name: 'Bob Johnson', role: 'Backend Developer', department: 'Engineering', status: 'In a Meeting', nextAvailable: '2:00 PM', avatar: 'BJ' },
  { id: 3, name: 'Charlie Davis', role: 'UX Designer', department: 'Design', status: 'Working from Home', freeTime: '6 hours remaining', avatar: 'CD' },
  { id: 4, name: 'Diana Evans', role: 'Product Manager', department: 'Product', status: 'In Training', nextAvailable: 'Tomorrow', avatar: 'DE' },
  { id: 5, name: 'Ethan Foster', role: 'QA Engineer', department: 'Engineering', status: 'Available', freeTime: '8 hours remaining', avatar: 'EF' },
  { id: 6, name: 'Fiona Green', role: 'HR Specialist', department: 'Human Resources', status: 'On Leave', nextAvailable: 'Oct 15', avatar: 'FG' },
  { id: 7, name: 'George Harris', role: 'Sales Executive', department: 'Sales', status: 'Traveling', nextAvailable: 'Oct 12', avatar: 'GH' },
  { id: 8, name: 'Hannah Adams', role: 'Data Scientist', department: 'Data', status: 'Working from Home', freeTime: '5 hours remaining', avatar: 'HA' },
  { id: 9, name: 'Ian Brooks', role: 'DevOps Engineer', department: 'Engineering', status: 'In a Meeting', nextAvailable: '4:30 PM', avatar: 'IB' },
  { id: 10, name: 'Julia Carter', role: 'Marketing Manager', department: 'Marketing', status: 'Available', freeTime: '2 hours remaining', avatar: 'JC' },
  { id: 11, name: 'Kevin Lee', role: 'Full Stack Dev', department: 'Engineering', status: 'Available', freeTime: '7 hours remaining', avatar: 'KL' },
  { id: 12, name: 'Laura Miller', role: 'Content Writer', department: 'Marketing', status: 'On Leave', nextAvailable: 'Oct 18', avatar: 'LM' }
];

const statusConfig = {
  'Available': { icon: <CheckCircle size={16} />, colorClass: 'status-available' },
  'In a Meeting': { icon: <Clock size={16} />, colorClass: 'status-busy' },
  'Working from Home': { icon: <Home size={16} />, colorClass: 'status-wfh' },
  'On Leave': { icon: <Calendar size={16} />, colorClass: 'status-leave' },
  'In Training': { icon: <BookOpen size={16} />, colorClass: 'status-training' },
  'Traveling': { icon: <Plane size={16} />, colorClass: 'status-travel' }
};

export const EmployeeAvailability = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [activeChatEmployee, setActiveChatEmployee] = useState(null);
  const [assignedTasks, setAssignedTasks] = useState(new Set());

  const departments = ['All', ...Array.from(new Set(mockEmployees.map(e => e.department)))];
  const statuses = ['All', ...Object.keys(statusConfig)];

  const filteredEmployees = useMemo(() => {
    return mockEmployees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            emp.role.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
      const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [searchTerm, statusFilter, departmentFilter]);

  const stats = useMemo(() => {
    const counts = { 'Available': 0, 'In a Meeting': 0, 'Working from Home': 0, 'On Leave': 0, 'In Training': 0, 'Traveling': 0 };
    mockEmployees.forEach(emp => {
      if (counts[emp.status] !== undefined) {
        counts[emp.status]++;
      }
    });
    return counts;
  }, []);

  return (
    <div className="availability-container fade-in">
      <header className="availability-header">
        <div>
          <h1 className="text-3xl font-bold">Employee Availability</h1>
          <p className="text-muted">Real-time status tracking for optimal task allocation.</p>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="stats-grid">
        {Object.entries(stats).map(([status, count]) => {
          const config = statusConfig[status];
          return (
            <div key={status} className={`stat-card ${config.colorClass}`}>
              <div className="stat-icon-wrapper">
                {config.icon}
              </div>
              <div className="stat-info">
                <span className="stat-value">{count}</span>
                <span className="stat-label">{status}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters and Search */}
      <div className="controls-section">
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
      <div className="employee-grid">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map(employee => {
            const config = statusConfig[employee.status];
            return (
              <div key={employee.id} className="employee-card">
                <div className="card-header">
                  <div className="employee-avatar">{employee.avatar}</div>
                  <button className="icon-btn"><MoreVertical size={18} /></button>
                </div>
                
                <div className="card-body">
                  <h3 className="employee-name">{employee.name}</h3>
                  <p className="employee-role">{employee.role}</p>
                  <p className="employee-dept">{employee.department}</p>
                </div>
                
                <div className="card-footer">
                  <div className={`status-badge ${config.colorClass}`}>
                    {config.icon}
                    <span>{employee.status}</span>
                  </div>
                  {employee.nextAvailable && (
                    <div className="next-available">
                      <span className="text-muted text-sm">Next: {employee.nextAvailable}</span>
                    </div>
                  )}
                  {employee.freeTime && (
                    <div className="next-available">
                      <span className="text-success text-sm">{employee.freeTime}</span>
                    </div>
                  )}
                </div>
                
                <div className="card-actions">
                  <button className="action-btn" title="Message" onClick={() => setActiveChatEmployee(employee)}><MessageSquare size={16} /></button>
                  <button className="action-btn" title="Email" onClick={() => window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${employee.name.toLowerCase().replace(' ', '.')}@example.com`, '_blank')}><Mail size={16} /></button>
                  <button 
                    className={`action-btn primary ${employee.status !== 'Available' || assignedTasks.has(employee.id) ? 'disabled' : ''}`} 
                    disabled={employee.status !== 'Available' || assignedTasks.has(employee.id)}
                    onClick={() => {
                      const newAssigned = new Set(assignedTasks);
                      newAssigned.add(employee.id);
                      setAssignedTasks(newAssigned);
                    }}
                    style={assignedTasks.has(employee.id) ? { backgroundColor: 'var(--status-success, #10b981)', borderColor: 'var(--status-success, #10b981)', color: 'white' } : {}}
                  >
                    {assignedTasks.has(employee.id) ? 'Task Assigned' : 'Assign Task'}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-results">
            <p>No employees found matching the current filters.</p>
          </div>
        )}
      </div>

      {activeChatEmployee && (
        <ChatModal 
          employee={activeChatEmployee} 
          onClose={() => setActiveChatEmployee(null)} 
        />
      )}
    </div>
  );
};
