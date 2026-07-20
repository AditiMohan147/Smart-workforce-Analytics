import React, { useState } from 'react';
import { Briefcase, Users, Plus, CheckCircle, XCircle, Search, Clock, MapPin, ChevronRight, X } from 'lucide-react';
import './ManagerOpportunities.css';

// Mock Data
const initialPostings = [
  { id: 1, title: 'Senior Frontend Engineer', type: 'Full-time', dept: 'Engineering', status: 'Active', applicants: 5, posted: '2 days ago' },
  { id: 2, title: 'UI/UX Design Gig', type: 'Gig', dept: 'Design', status: 'Active', applicants: 12, posted: '1 week ago' },
  { id: 3, title: 'Data Pipeline Optimization', type: 'Project', dept: 'Data', status: 'Closed', applicants: 3, posted: '1 month ago' },
];

const initialApplicants = [
  { id: 101, name: 'Alice Smith', role: 'Frontend Dev', appliedFor: 'Senior Frontend Engineer', matchScore: 92, status: 'Pending', avatar: 'AS' },
  { id: 102, name: 'John Doe', role: 'Fullstack Dev', appliedFor: 'Senior Frontend Engineer', matchScore: 78, status: 'Pending', avatar: 'JD' },
  { id: 103, name: 'Emily Chen', role: 'Graphic Designer', appliedFor: 'UI/UX Design Gig', matchScore: 95, status: 'Pending', avatar: 'EC' },
  { id: 104, name: 'Michael Ross', role: 'Backend Dev', appliedFor: 'UI/UX Design Gig', matchScore: 45, status: 'Rejected', avatar: 'MR' },
];

export const ManagerOpportunities = () => {
  const [activeTab, setActiveTab] = useState('postings'); // 'postings' or 'applicants'
  const [postings, setPostings] = useState(initialPostings);
  const [applicants, setApplicants] = useState(initialApplicants);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // New Form State
  const [newOpp, setNewOpp] = useState({ title: '', type: 'Full-time', dept: 'Engineering', desc: '' });

  const handleCreate = (e) => {
    e.preventDefault();
    const newPosting = {
      id: Date.now(),
      title: newOpp.title,
      type: newOpp.type,
      dept: newOpp.dept,
      status: 'Active',
      applicants: 0,
      posted: 'Just now'
    };
    setPostings([newPosting, ...postings]);
    setShowCreateModal(false);
    setNewOpp({ title: '', type: 'Full-time', dept: 'Engineering', desc: '' });
  };

  const updateApplicantStatus = (id, newStatus) => {
    setApplicants(applicants.map(app => 
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  const filteredApplicants = applicants.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    app.appliedFor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="manager-opps-page fade-in">
      <div className="page-header mb-xl flex-between">
        <div>
          <h1 className="text-3xl font-bold m-0 text-primary-color">Opportunity Marketplace</h1>
          <p className="text-secondary mt-sm m-0">Manage internal job postings and review applicants.</p>
        </div>
        <button 
          className="btn btn-primary flex items-center gap-sm"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={18} /> Create Opportunity
        </button>
      </div>

      {/* Tabs */}
      <div className="opps-tabs mb-xl">
        <button 
          className={`opps-tab ${activeTab === 'postings' ? 'active' : ''}`}
          onClick={() => setActiveTab('postings')}
        >
          <Briefcase size={18} /> My Postings
        </button>
        <button 
          className={`opps-tab ${activeTab === 'applicants' ? 'active' : ''}`}
          onClick={() => setActiveTab('applicants')}
        >
          <Users size={18} /> Applicants 
          {applicants.filter(a => a.status === 'Pending').length > 0 && (
            <span className="badge-count">{applicants.filter(a => a.status === 'Pending').length}</span>
          )}
        </button>
      </div>

      {/* Content area */}
      <div className="opps-content">
        {activeTab === 'postings' && (
          <div className="postings-grid animate-fade-in">
            {postings.map(post => (
              <div key={post.id} className="posting-card">
                <div className="flex-between mb-sm">
                  <span className={`status-badge ${post.status === 'Active' ? 'bg-success text-white' : 'bg-gray text-secondary'}`}>
                    {post.status}
                  </span>
                  <span className="text-xs text-tertiary">{post.posted}</span>
                </div>
                <h3 className="m-0 text-lg font-bold mb-xs">{post.title}</h3>
                <div className="flex items-center gap-md text-sm text-secondary mb-md">
                  <span className="flex items-center gap-xs"><Clock size={14} /> {post.type}</span>
                  <span className="flex items-center gap-xs"><MapPin size={14} /> {post.dept}</span>
                </div>
                
                <div className="posting-footer flex-between">
                  <div className="applicants-summary">
                    <Users size={16} className="text-primary-color" />
                    <span className="font-bold">{post.applicants}</span> applicants
                  </div>
                  <button 
                    className="btn btn-outline btn-sm flex items-center gap-xs"
                    onClick={() => {
                      setSearchQuery(post.title);
                      setActiveTab('applicants');
                    }}
                  >
                    Review <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'applicants' && (
          <div className="applicants-view animate-fade-in">
            <div className="search-bar mb-lg" style={{ maxWidth: '400px' }}>
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Filter by applicant or role..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="applicants-list">
              {filteredApplicants.map(app => (
                <div key={app.id} className="applicant-item">
                  <div className="app-info-left">
                    <div className="app-avatar">{app.avatar}</div>
                    <div>
                      <h4 className="m-0 text-md">{app.name}</h4>
                      <p className="m-0 text-xs text-secondary">{app.role}</p>
                    </div>
                  </div>
                  
                  <div className="app-info-middle">
                    <p className="m-0 text-xs text-tertiary uppercase font-bold">Applied For</p>
                    <p className="m-0 text-sm font-medium">{app.appliedFor}</p>
                  </div>

                  <div className="app-info-score">
                    <div className="score-ring" style={{ border: `4px solid ${app.matchScore > 80 ? 'var(--status-success)' : 'var(--status-warning)'}` }}>
                      {app.matchScore}%
                    </div>
                    <span className="text-xs text-secondary mt-xs">Match</span>
                  </div>

                  <div className="app-actions">
                    {app.status === 'Pending' ? (
                      <>
                        <button 
                          className="btn-icon-danger" 
                          title="Reject"
                          onClick={() => updateApplicantStatus(app.id, 'Rejected')}
                        >
                          <XCircle size={24} />
                        </button>
                        <button 
                          className="btn-icon-success" 
                          title="Approve"
                          onClick={() => updateApplicantStatus(app.id, 'Approved')}
                        >
                          <CheckCircle size={24} />
                        </button>
                      </>
                    ) : (
                      <span className={`status-pill ${app.status === 'Approved' ? 'success' : 'danger'}`}>
                        {app.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {filteredApplicants.length === 0 && (
                <p className="text-center text-secondary py-xl">No applicants found.</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-content opp-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg">
              <h2 className="m-0 text-xl font-bold">Create New Opportunity</h2>
              <button className="icon-btn" onClick={() => setShowCreateModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="form-group mb-md">
                <label className="form-label font-bold text-sm mb-xs block">Opportunity Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required 
                  value={newOpp.title}
                  onChange={(e) => setNewOpp({...newOpp, title: e.target.value})}
                  placeholder="e.g. Lead Developer"
                />
              </div>
              
              <div className="flex gap-md mb-md">
                <div className="form-group flex-1">
                  <label className="form-label font-bold text-sm mb-xs block">Type</label>
                  <select 
                    className="form-control"
                    value={newOpp.type}
                    onChange={(e) => setNewOpp({...newOpp, type: e.target.value})}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Gig">Gig (Part-time)</option>
                    <option value="Project">Project Based</option>
                  </select>
                </div>
                <div className="form-group flex-1">
                  <label className="form-label font-bold text-sm mb-xs block">Department</label>
                  <select 
                    className="form-control"
                    value={newOpp.dept}
                    onChange={(e) => setNewOpp({...newOpp, dept: e.target.value})}
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Product">Product</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
              </div>

              <div className="form-group mb-xl">
                <label className="form-label font-bold text-sm mb-xs block">Description & Requirements</label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  required
                  value={newOpp.desc}
                  onChange={(e) => setNewOpp({...newOpp, desc: e.target.value})}
                  placeholder="Describe the role and list required skills..."
                ></textarea>
              </div>

              <div className="flex justify-end gap-sm">
                <button type="button" className="btn btn-outline" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Opportunity</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
