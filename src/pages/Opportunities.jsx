import React, { useState } from 'react';
import { Card, CardBody } from '../components/ui/Card';
import { Briefcase, Search, Plus, Clock, Award, Users, Filter, CheckCircle, XCircle } from 'lucide-react';
import './Opportunities.css';

const MOCK_OPPORTUNITIES = [
  {
    id: 1,
    name: 'Q3 Marketing Campaign UI',
    department: 'Marketing',
    duration: '2 Months',
    experience: '2+ Years',
    description: 'Looking for a frontend developer to assist the marketing team in building interactive landing pages for the Q3 campaign launch.',
    skills: ['React', 'CSS', 'Figma'],
    status: 'Open'
  },
  {
    id: 2,
    name: 'Database Migration Assistant',
    department: 'Engineering',
    duration: '1 Month',
    experience: '4+ Years',
    description: 'We need an experienced backend engineer to help validate data integrity during our upcoming move from PostgreSQL to DynamoDB.',
    skills: ['PostgreSQL', 'AWS', 'Node.js'],
    status: 'Open'
  },
  {
    id: 3,
    name: 'Employee Onboarding Module',
    department: 'HR',
    duration: '3 Months',
    experience: '1+ Years',
    description: 'Help the HR tech team build a new onboarding checklist module for new hires. Great for full-stack developers looking for cross-functional experience.',
    skills: ['JavaScript', 'React', 'Express'],
    status: 'Open'
  }
];

const MOCK_APPLICATIONS = [
  { id: 101, oppId: 1, applicantName: 'Alice Smith', applicantRole: 'Frontend Dev', status: 'Pending' },
  { id: 102, oppId: 1, applicantName: 'Bob Johnson', applicantRole: 'UI/UX Designer', status: 'Approved' }
];

export const Opportunities = () => {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [opportunities, setOpportunities] = useState(MOCK_OPPORTUNITIES);
  const [applications, setApplications] = useState(MOCK_APPLICATIONS);
  
  // My Applications State (Simulating current user is John Doe)
  const [myApplications, setMyApplications] = useState([]);
  
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [newOpp, setNewOpp] = useState({ name: '', department: 'Engineering', duration: '', experience: '', description: '', skills: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const handleApply = (opp) => {
    // Check if already applied
    if (myApplications.find(a => a.oppId === opp.id)) return;
    
    const newApp = {
      id: Date.now(),
      oppId: opp.id,
      name: opp.name,
      department: opp.department,
      status: 'Pending',
      appliedOn: new Date().toLocaleDateString()
    };
    setMyApplications([...myApplications, newApp]);
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const newOpportunity = {
      id: Date.now(),
      ...newOpp,
      skills: newOpp.skills.split(',').map(s => s.trim()),
      status: 'Open'
    };
    setOpportunities([...opportunities, newOpportunity]);
    setIsPublishModalOpen(false);
    setNewOpp({ name: '', department: 'Engineering', duration: '', experience: '', description: '', skills: '' });
  };

  const handleApprove = (appId) => {
    setApplications(applications.map(app => app.id === appId ? { ...app, status: 'Approved' } : app));
  };

  const handleReject = (appId) => {
    setApplications(applications.map(app => app.id === appId ? { ...app, status: 'Rejected' } : app));
  };

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.name.toLowerCase().includes(searchTerm.toLowerCase()) || opp.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === 'All' || opp.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="opportunities-page animate-fade-in p-xl">
      <div className="page-header flex justify-between items-center mb-xl">
        <div>
          <h1 className="text-2xl font-bold text-primary-color m-0">Internal Opportunity Marketplace</h1>
          <p className="text-secondary mt-xs">Discover temporary work, build new skills, and promote internal mobility.</p>
        </div>
        <button className="btn btn-primary flex items-center gap-sm shadow-sm" onClick={() => setIsPublishModalOpen(true)}>
          <Plus size={18} /> Publish Opportunity
        </button>
      </div>

      <div className="opps-navigation mb-lg border-b flex gap-lg">
        <button 
          className={`opps-nav-btn ${activeTab === 'marketplace' ? 'active' : ''}`}
          onClick={() => setActiveTab('marketplace')}
        >
          Marketplace
        </button>
        <button 
          className={`opps-nav-btn ${activeTab === 'my-applications' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-applications')}
        >
          My Applications <span className="badge">{myApplications.length}</span>
        </button>
        <button 
          className={`opps-nav-btn ${activeTab === 'manager-review' ? 'active' : ''}`}
          onClick={() => setActiveTab('manager-review')}
        >
          Manager Review
        </button>
      </div>

      {activeTab === 'marketplace' && (
        <div className="marketplace-tab">
          <div className="filters-bar" style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
            <div className="search-input-container" style={{ flex: 1, position: 'relative' }}>
              <Search size={18} className="search-icon" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
              <input 
                type="text" 
                placeholder="Search opportunities by keyword..." 
                className="search-input form-control"
                style={{ width: '100%', paddingLeft: '36px', borderRadius: '20px', border: '1px solid #9ca3af' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="form-control"
              style={{ width: '200px', flexShrink: 0, borderRadius: '20px', border: '1px solid #9ca3af' }}
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <div className="opps-grid">
            {filteredOpportunities.map(opp => {
              const hasApplied = myApplications.some(a => a.oppId === opp.id);
              return (
                <Card key={opp.id} className="opp-card hover-lift">
                  <CardBody className="flex flex-col h-full">
                    <div className="flex justify-between items-start mb-sm">
                      <h3 className="m-0 text-lg font-semibold text-primary-color">{opp.name}</h3>
                      <span className="dept-badge bg-gray-100 text-xs px-sm py-xs rounded font-medium text-secondary">{opp.department}</span>
                    </div>
                    
                    <div className="opp-meta flex gap-md mb-md">
                      <span className="flex items-center gap-xs text-xs text-tertiary"><Clock size={14}/> {opp.duration}</span>
                      <span className="flex items-center gap-xs text-xs text-tertiary"><Award size={14}/> {opp.experience}</span>
                    </div>

                    <p className="text-sm text-secondary flex-1 leading-relaxed mb-md">
                      {opp.description}
                    </p>

                    <div className="opp-skills flex flex-wrap gap-xs mb-md">
                      {opp.skills.map((skill, i) => (
                        <span key={i} className="skill-tag text-xs bg-brown-light text-primary px-sm py-xs rounded">{skill}</span>
                      ))}
                    </div>

                    <div className="border-t pt-md mt-auto flex justify-between items-center">
                      <span className="text-xs text-tertiary font-medium">Status: {opp.status}</span>
                      <button 
                        className={`btn btn-sm ${hasApplied ? 'btn-outline border-success text-success' : 'btn-primary'}`}
                        onClick={() => handleApply(opp)}
                        disabled={hasApplied}
                      >
                        {hasApplied ? 'Applied ✓' : 'Apply Now'}
                      </button>
                    </div>
                  </CardBody>
                </Card>
              )
            })}
            
            {filteredOpportunities.length === 0 && (
              <div className="col-span-full text-center py-xl text-tertiary">
                <Briefcase size={48} className="mx-auto mb-md opacity-50" />
                <p>No opportunities found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'my-applications' && (
        <div className="my-apps-tab">
          {myApplications.length === 0 ? (
            <div className="text-center py-xl text-tertiary bg-surface rounded-lg border">
              <p>You haven't applied to any opportunities yet.</p>
            </div>
          ) : (
            <div className="apps-list flex flex-col gap-md">
              {myApplications.map(app => (
                <div key={app.id} className="app-list-item bg-surface border rounded-lg p-md flex justify-between items-center shadow-sm">
                  <div>
                    <h4 className="m-0 text-md font-semibold text-primary-color mb-xs">{app.name}</h4>
                    <p className="m-0 text-sm text-secondary">{app.department} &bull; Applied: {app.appliedOn}</p>
                  </div>
                  <div className="status-indicator">
                    <span className={`status-badge px-md py-sm rounded-full text-sm font-medium ${
                      app.status === 'Pending' ? 'bg-orange-light text-warning' : 
                      app.status === 'Approved' ? 'bg-green-light text-success' : 'bg-red-light text-error'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'manager-review' && (
        <div className="manager-review-tab">
          <div className="bg-surface border rounded-lg overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-md text-sm font-semibold text-secondary">Applicant</th>
                  <th className="p-md text-sm font-semibold text-secondary">Opportunity</th>
                  <th className="p-md text-sm font-semibold text-secondary">Status</th>
                  <th className="p-md text-sm font-semibold text-secondary text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => {
                  const opp = opportunities.find(o => o.id === app.oppId);
                  return (
                    <tr key={app.id} className="border-b last:border-b-0 hover-bg-surface-hover transition">
                      <td className="p-md">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-brown-light text-primary flex items-center justify-center font-bold text-xs">
                            {app.applicantName.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <div>
                            <p className="m-0 text-sm font-medium">{app.applicantName}</p>
                            <p className="m-0 text-xs text-tertiary">{app.applicantRole}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-md text-sm font-medium">{opp ? opp.name : 'Unknown Project'}</td>
                      <td className="p-md">
                        <span className={`px-sm py-xs rounded text-xs font-medium ${
                          app.status === 'Pending' ? 'bg-orange-light text-warning' : 
                          app.status === 'Approved' ? 'bg-green-light text-success' : 'bg-red-light text-error'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="p-md text-right">
                        {app.status === 'Pending' && (
                          <div className="flex justify-end gap-sm">
                            <button className="icon-btn text-success hover-bg-green-light" onClick={() => handleApprove(app.id)} title="Approve">
                              <CheckCircle size={18} />
                            </button>
                            <button className="icon-btn text-error hover-bg-red-light" onClick={() => handleReject(app.id)} title="Reject">
                              <XCircle size={18} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Publish Modal */}
      {isPublishModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content opp-modal">
            <div className="modal-header">
              <h2>Publish Internal Opportunity</h2>
              <button className="icon-btn" onClick={() => setIsPublishModalOpen(false)}><XCircle size={24}/></button>
            </div>
            <form onSubmit={handlePublish} className="modal-body">
              <div className="form-group">
                <label>Project Name</label>
                <input type="text" className="form-control" required value={newOpp.name} onChange={e => setNewOpp({...newOpp, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div className="form-group">
                  <label>Department</label>
                  <select className="form-control" value={newOpp.department} onChange={e => setNewOpp({...newOpp, department: e.target.value})}>
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="HR">HR</option>
                    <option value="Design">Design</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input type="text" className="form-control" placeholder="e.g. 3 Months" required value={newOpp.duration} onChange={e => setNewOpp({...newOpp, duration: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div className="form-group">
                  <label>Experience Required</label>
                  <input type="text" className="form-control" placeholder="e.g. 2+ Years" required value={newOpp.experience} onChange={e => setNewOpp({...newOpp, experience: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Required Skills (Comma separated)</label>
                  <input type="text" className="form-control" placeholder="e.g. React, Node.js" required value={newOpp.skills} onChange={e => setNewOpp({...newOpp, skills: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" rows="2" required value={newOpp.description} onChange={e => setNewOpp({...newOpp, description: e.target.value})}></textarea>
              </div>
              <div className="modal-footer mt-lg">
                <button type="button" className="btn btn-outline" onClick={() => setIsPublishModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Opportunity</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
