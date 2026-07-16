import React, { useState } from 'react';
import { Lightbulb, CheckCircle, XCircle, Search, Clock, Archive, ChevronRight, X, MessageSquare } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerIdeas.css';

// Mock Data
const initialIdeas = [
  { 
    id: 1, 
    title: 'Automate Onboarding Emails', 
    submitter: 'Alice Smith', 
    category: 'Process', 
    date: '2026-07-10',
    description: 'We should create a sequence of automated emails for new hires covering IT setup, HR policies, and welcome messages to save HR time.',
    impact: 'Will save HR ~5 hours per week.',
    status: 'Pending'
  },
  { 
    id: 2, 
    title: 'Dark Mode for Client App', 
    submitter: 'Charlie Davis', 
    category: 'Product', 
    date: '2026-07-12',
    description: 'Clients have been requesting a dark mode toggle. We already have the color tokens in CSS, it just needs to be wired up to a context provider.',
    impact: 'High client satisfaction and modern feel.',
    status: 'Pending'
  },
  { 
    id: 3, 
    title: 'Switch to Cloudflare for CDN', 
    submitter: 'Bob Johnson', 
    category: 'Cost Saving', 
    date: '2026-07-14',
    description: 'Our current CDN provider is charging us a premium for bandwidth. Switching to Cloudflare could reduce our infrastructure bill.',
    impact: 'Estimated saving of $200/month.',
    status: 'Pending'
  },
  { 
    id: 4, 
    title: 'Weekly Team Yoga', 
    submitter: 'Diana Evans', 
    category: 'Culture', 
    date: '2026-06-20',
    description: 'Hire a virtual yoga instructor for 30 minutes every Wednesday.',
    impact: 'Better team health.',
    status: 'Approved'
  },
  { 
    id: 5, 
    title: 'Buy new standing desks', 
    submitter: 'Ethan Foster', 
    category: 'Cost Saving', 
    date: '2026-06-15',
    description: 'Buy everyone a $1000 standing desk.',
    impact: 'Expensive.',
    status: 'Rejected'
  }
];

export const ManagerIdeas = () => {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [activeTab, setActiveTab] = useState('Pending'); // 'Pending' or 'Reviewed'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Feedback Modal State
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [feedbackAction, setFeedbackAction] = useState(''); // 'Approve' or 'Reject'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const displayedIdeas = ideas.filter(idea => {
    const matchesTab = activeTab === 'Pending' ? idea.status === 'Pending' : idea.status !== 'Pending';
    const matchesSearch = idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          idea.submitter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const openFeedbackModal = (action) => {
    setFeedbackAction(action);
    setFeedbackMessage('');
    setFeedbackModalOpen(true);
  };

  const handleProcessIdea = (e) => {
    e.preventDefault();
    if (!feedbackMessage) return;

    setIdeas(ideas.map(idea => 
      idea.id === selectedIdea.id 
        ? { ...idea, status: feedbackAction === 'Approve' ? 'Approved' : 'Rejected', managerFeedback: feedbackMessage }
        : idea
    ));

    setFeedbackModalOpen(false);
    setSelectedIdea(null);
    
    // Simulate notification
    alert(`Feedback sent to ${selectedIdea.submitter}. Idea marked as ${feedbackAction}d.`);
  };

  const getStatusColor = (status) => {
    if (status === 'Pending') return 'var(--status-warning)';
    if (status === 'Approved') return 'var(--status-success)';
    if (status === 'Rejected') return 'var(--status-danger)';
    return 'var(--text-secondary)';
  };

  return (
    <div className="manager-ideas-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <Lightbulb size={28} /> Employee Ideas Inbox
        </h1>
        <p className="text-secondary mt-sm m-0">Review, evaluate, and provide feedback on team innovations.</p>
      </div>

      <div className="ideas-layout-grid">
        {/* Left Column: Inbox List */}
        <div className="ideas-list-col">
          <Card className="h-full flex flex-col">
            <CardBody className="p-0 flex flex-col h-full">
              {/* Inbox Controls */}
              <div className="inbox-controls p-md border-b border-light">
                <div className="tabs flex gap-md mb-md">
                  <button 
                    className={`tab-btn ${activeTab === 'Pending' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('Pending'); setSelectedIdea(null); }}
                  >
                    <Clock size={16} /> Pending Review
                    {ideas.filter(i => i.status === 'Pending').length > 0 && (
                      <span className="badge warning ml-xs">{ideas.filter(i => i.status === 'Pending').length}</span>
                    )}
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'Reviewed' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('Reviewed'); setSelectedIdea(null); }}
                  >
                    <Archive size={16} /> Reviewed
                  </button>
                </div>
                <div className="search-bar w-full">
                  <Search size={18} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search ideas..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
              </div>

              {/* Idea List */}
              <div className="idea-list flex-1 overflow-y-auto">
                {displayedIdeas.map(idea => (
                  <div 
                    key={idea.id} 
                    className={`idea-list-item ${selectedIdea?.id === idea.id ? 'selected' : ''}`}
                    onClick={() => setSelectedIdea(idea)}
                  >
                    <div className="flex-between mb-xs">
                      <span className="text-xs font-bold text-tertiary uppercase">{idea.category}</span>
                      <span className="text-xs text-secondary">{idea.date}</span>
                    </div>
                    <h4 className="m-0 text-md text-primary-color mb-xs font-bold line-clamp-1">{idea.title}</h4>
                    <p className="m-0 text-sm text-secondary">By {idea.submitter}</p>
                    
                    {activeTab === 'Reviewed' && (
                      <span className="status-badge mt-sm block w-max" style={{ color: getStatusColor(idea.status), backgroundColor: `${getStatusColor(idea.status)}15` }}>
                        {idea.status}
                      </span>
                    )}
                  </div>
                ))}
                {displayedIdeas.length === 0 && (
                  <div className="p-xl text-center text-tertiary">
                    No ideas found in this queue.
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Right Column: Detail View */}
        <div className="idea-detail-col">
          {selectedIdea ? (
            <Card className="h-full animate-fade-in border-primary-light">
              <CardBody className="p-xl flex flex-col h-full">
                <div className="flex-between mb-md">
                  <span className="badge outline uppercase text-xs font-bold text-tertiary">{selectedIdea.category}</span>
                  <span className="text-sm text-secondary flex items-center gap-xs">
                    <Clock size={14} /> Submitted {selectedIdea.date}
                  </span>
                </div>
                
                <h2 className="text-2xl font-bold text-primary-color m-0 mb-sm">{selectedIdea.title}</h2>
                <div className="submitter-info flex items-center gap-sm mb-lg pb-md border-b border-light">
                  <div className="avatar sm bg-primary text-white">
                    {selectedIdea.submitter.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <span className="block text-sm font-bold">{selectedIdea.submitter}</span>
                  </div>
                </div>

                <div className="idea-content mb-xl flex-1">
                  <h4 className="text-md font-bold mb-xs">Description</h4>
                  <p className="text-secondary leading-relaxed mb-lg">{selectedIdea.description}</p>

                  <h4 className="text-md font-bold mb-xs">Estimated Impact</h4>
                  <p className="text-secondary leading-relaxed">{selectedIdea.impact}</p>
                </div>

                {/* Actions or Status */}
                <div className="idea-actions border-t border-light pt-lg mt-auto">
                  {selectedIdea.status === 'Pending' ? (
                    <div className="flex gap-md">
                      <button 
                        className="btn flex-1 flex items-center justify-center gap-xs border-danger text-danger bg-transparent hover:bg-danger-light"
                        onClick={() => openFeedbackModal('Reject')}
                      >
                        <XCircle size={18} /> Reject
                      </button>
                      <button 
                        className="btn flex-1 flex items-center justify-center gap-xs bg-success text-white hover:opacity-90"
                        onClick={() => openFeedbackModal('Approve')}
                      >
                        <CheckCircle size={18} /> Approve
                      </button>
                    </div>
                  ) : (
                    <div className="reviewed-state">
                      <div className="flex items-center gap-sm mb-md">
                        <span className="status-badge" style={{ color: getStatusColor(selectedIdea.status), backgroundColor: `${getStatusColor(selectedIdea.status)}20`, fontSize: '1rem', padding: '6px 16px' }}>
                          Idea {selectedIdea.status}
                        </span>
                      </div>
                      {selectedIdea.managerFeedback && (
                        <div className="feedback-box bg-main p-md rounded border border-light">
                          <span className="block text-xs font-bold text-secondary mb-xs flex items-center gap-xs">
                            <MessageSquare size={12} /> Your Feedback to {selectedIdea.submitter}:
                          </span>
                          <p className="m-0 text-sm italic">"{selectedIdea.managerFeedback}"</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>
          ) : (
            <div className="empty-detail h-full flex flex-col items-center justify-center text-tertiary p-xl text-center border border-dashed border-light rounded-lg">
              <Lightbulb size={64} className="mb-md opacity-20" />
              <h3 className="text-lg m-0 mb-xs">Select an Idea to Review</h3>
              <p className="text-sm">Click on any idea from the inbox queue to view its full details and provide feedback.</p>
            </div>
          )}
        </div>
      </div>

      {/* Feedback Modal */}
      {feedbackModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content feedback-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg border-b pb-md">
              <h2 className="m-0 text-xl font-bold flex items-center gap-sm">
                {feedbackAction === 'Approve' ? <CheckCircle className="text-success" /> : <XCircle className="text-danger" />}
                {feedbackAction} Idea
              </h2>
              <button className="icon-btn" onClick={() => setFeedbackModalOpen(false)}><X size={24} /></button>
            </div>

            <form onSubmit={handleProcessIdea}>
              <div className="form-group mb-xl">
                <label className="form-label font-bold text-sm mb-xs block">
                  Feedback for {selectedIdea?.submitter} (Required)
                </label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  value={feedbackMessage}
                  onChange={(e) => setFeedbackMessage(e.target.value)}
                  placeholder={`Explain why this idea is being ${feedbackAction.toLowerCase()}d...`}
                  required
                ></textarea>
                <p className="text-xs text-secondary mt-xs">This feedback will be sent directly to the employee.</p>
              </div>

              <div className="flex justify-end gap-sm">
                <button type="button" className="btn btn-outline" onClick={() => setFeedbackModalOpen(false)}>Cancel</button>
                <button 
                  type="submit" 
                  className={`btn text-white ${feedbackAction === 'Approve' ? 'bg-success' : 'bg-danger'}`}
                >
                  Confirm & Send Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
