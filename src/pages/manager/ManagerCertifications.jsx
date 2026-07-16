import React, { useState } from 'react';
import { Award, AlertTriangle, ShieldAlert, CheckCircle, Bell, Search, Filter, MailCheck } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerCertifications.css';

// Mock Data
const initialCerts = [
  { id: 1, empName: 'Alice Smith', empRole: 'Frontend Dev', title: 'AWS Cloud Practitioner', authority: 'Amazon Web Services', issueDate: '2023-01-15', expiryDate: '2026-01-15', status: 'Valid' },
  { id: 2, empName: 'Bob Johnson', empRole: 'Backend Dev', title: 'AWS Certified Solutions Architect', authority: 'Amazon Web Services', issueDate: '2022-08-10', expiryDate: '2025-08-10', status: 'Valid' },
  { id: 3, empName: 'Charlie Davis', empRole: 'UX Designer', title: 'Google UX Design Professional', authority: 'Google', issueDate: '2021-05-20', expiryDate: '2024-05-20', status: 'Expired' },
  { id: 4, empName: 'Diana Evans', empRole: 'Product Manager', title: 'Certified Scrum Professional (CSP)', authority: 'Scrum Alliance', issueDate: '2022-11-01', expiryDate: '2024-11-01', status: 'Expiring Soon' },
  { id: 5, empName: 'Ethan Foster', empRole: 'QA Engineer', title: 'ISTQB Foundation Level', authority: 'ISTQB', issueDate: '2024-02-10', expiryDate: '2027-02-10', status: 'Valid' },
  { id: 6, empName: 'Alice Smith', empRole: 'Frontend Dev', title: 'React Advanced Concepts', authority: 'Meta', issueDate: '2023-09-05', expiryDate: '2024-09-05', status: 'Expiring Soon' }
];

export const ManagerCertifications = () => {
  const [certs] = useState(initialCerts);
  const [remindersSent, setRemindersSent] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const stats = {
    total: certs.length,
    valid: certs.filter(c => c.status === 'Valid').length,
    expiring: certs.filter(c => c.status === 'Expiring Soon').length,
    expired: certs.filter(c => c.status === 'Expired').length
  };

  const actionItems = certs.filter(c => c.status === 'Expired' || c.status === 'Expiring Soon');
  
  const filteredDirectory = certs.filter(cert => {
    const matchesSearch = cert.empName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cert.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || cert.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSendReminder = (id) => {
    // In a real app, trigger an API call to send an email/notification
    setRemindersSent(new Set([...remindersSent, id]));
  };

  const getStatusIcon = (status) => {
    if (status === 'Valid') return <CheckCircle size={16} className="text-success" />;
    if (status === 'Expiring Soon') return <AlertTriangle size={16} className="text-warning" />;
    return <ShieldAlert size={16} className="text-danger" />;
  };

  const getStatusClass = (status) => {
    if (status === 'Valid') return 'bg-success-light text-success';
    if (status === 'Expiring Soon') return 'bg-warning-light text-warning';
    return 'bg-danger-light text-danger';
  };

  return (
    <div className="manager-certs-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color">Certification Tracker</h1>
        <p className="text-secondary mt-sm m-0">Monitor team compliance and track expiring professional certifications.</p>
      </div>

      {/* Metrics Row */}
      <div className="cert-stats-grid mb-xl">
        <div className="stat-card">
          <div className="stat-icon bg-primary-light text-primary"><Award size={24} /></div>
          <div>
            <p className="stat-label">Total Certifications</p>
            <h2 className="stat-value">{stats.total}</h2>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-warning-light text-warning"><AlertTriangle size={24} /></div>
          <div>
            <p className="stat-label">Expiring Soon (90 Days)</p>
            <h2 className="stat-value">{stats.expiring}</h2>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-danger-light text-danger"><ShieldAlert size={24} /></div>
          <div>
            <p className="stat-label">Expired</p>
            <h2 className="stat-value">{stats.expired}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Main Directory */}
        <div className="main-col">
          <Card>
            <CardHeader title="Certification Directory" />
            <CardBody>
              <div className="controls-section mb-lg">
                <div className="search-bar">
                  <Search size={18} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search by Employee or Certification..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
                <div className="filters">
                  <div className="filter-group">
                    <Filter size={16} className="filter-icon" />
                    <select 
                      value={statusFilter} 
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="filter-select"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Valid">Valid</option>
                      <option value="Expiring Soon">Expiring Soon</option>
                      <option value="Expired">Expired</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="table-responsive">
                <table className="cert-table">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Certification</th>
                      <th>Status</th>
                      <th>Expiration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDirectory.map(cert => (
                      <tr key={cert.id}>
                        <td>
                          <div className="font-bold">{cert.empName}</div>
                          <div className="text-xs text-secondary">{cert.empRole}</div>
                        </td>
                        <td>
                          <div className="font-medium text-primary-color">{cert.title}</div>
                          <div className="text-xs text-tertiary">{cert.authority}</div>
                        </td>
                        <td>
                          <div className={`status-badge ${getStatusClass(cert.status)} flex items-center gap-xs w-max`}>
                            {getStatusIcon(cert.status)}
                            <span>{cert.status}</span>
                          </div>
                        </td>
                        <td className="text-sm font-medium">
                          {cert.expiryDate}
                        </td>
                      </tr>
                    ))}
                    {filteredDirectory.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center py-xl text-secondary">No certifications match your search.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Action Required Sidebar */}
        <div className="side-col">
          <Card className="alert-card border-warning">
            <CardHeader 
              title={<span className="flex items-center gap-sm text-warning"><AlertTriangle size={18}/> Action Required</span>} 
            />
            <CardBody className="p-0">
              <div className="action-list">
                {actionItems.length > 0 ? (
                  actionItems.map(cert => {
                    const isSent = remindersSent.has(cert.id);
                    return (
                      <div key={cert.id} className="action-item">
                        <div className="flex-between mb-xs">
                          <span className="font-bold">{cert.empName}</span>
                          <span className={`text-xs font-bold ${cert.status === 'Expired' ? 'text-danger' : 'text-warning'}`}>
                            {cert.status}
                          </span>
                        </div>
                        <p className="m-0 text-sm text-secondary mb-xs">{cert.title}</p>
                        <p className="m-0 text-xs text-tertiary mb-md">Exp: {cert.expiryDate}</p>
                        
                        <button 
                          className={`btn w-full flex items-center justify-center gap-sm ${isSent ? 'btn-success-solid' : 'btn-outline'}`}
                          onClick={() => handleSendReminder(cert.id)}
                          disabled={isSent}
                        >
                          {isSent ? (
                            <><MailCheck size={16} /> Reminder Sent</>
                          ) : (
                            <><Bell size={16} /> Send Reminder</>
                          )}
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-lg text-center text-secondary">
                    <CheckCircle size={32} className="mx-auto mb-sm text-success opacity-50" />
                    <p className="m-0">All certifications are up to date. No actions required.</p>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
