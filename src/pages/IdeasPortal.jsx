import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Lightbulb, ThumbsUp, MessageSquare, Plus, CheckCircle, Clock, X, Filter } from 'lucide-react';
import './IdeasPortal.css';

const INITIAL_IDEAS = [
  {
    id: 1,
    title: 'Implement Flexible Friday Hours',
    category: 'Culture',
    description: 'Allow employees to compress their Friday hours into Monday-Thursday to get a head start on the weekend.',
    author: 'Sarah Jenkins',
    avatar: 'SJ',
    status: 'Under Review',
    votes: 42,
    hasVoted: false,
    comments: 12
  },
  {
    id: 2,
    title: 'Automated Expense Reporting',
    category: 'Process',
    description: 'Integrate our corporate cards directly with the HR portal so expenses are drafted automatically.',
    author: 'Mike Ross',
    avatar: 'MR',
    status: 'Planned',
    votes: 89,
    hasVoted: true,
    comments: 5
  },
  {
    id: 3,
    title: 'Dark Mode for Workforce Hub',
    category: 'Product',
    description: 'Add a system-wide dark mode toggle for the employee portal to reduce eye strain.',
    author: 'Emily Stanton',
    avatar: 'ES',
    status: 'Implemented',
    votes: 156,
    hasVoted: true,
    comments: 34
  },
  {
    id: 4,
    title: 'Monthly "Lunch & Learn" Sessions',
    category: 'Culture',
    description: 'Host optional monthly sessions where team members can present on a topic they are passionate about.',
    author: 'John Doe',
    avatar: 'JD',
    status: 'Submitted',
    votes: 14,
    hasVoted: false,
    comments: 2
  }
];

export const IdeasPortal = () => {
  const [ideas, setIdeas] = useState(INITIAL_IDEAS);
  const [activeTab, setActiveTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newIdea, setNewIdea] = useState({ title: '', category: 'Product', description: '' });

  const handleVote = (id) => {
    setIdeas(ideas.map(idea => {
      if (idea.id === id) {
        return {
          ...idea,
          votes: idea.hasVoted ? idea.votes - 1 : idea.votes + 1,
          hasVoted: !idea.hasVoted
        };
      }
      return idea;
    }));
  };

  const handleSubmitIdea = (e) => {
    e.preventDefault();
    if (!newIdea.title || !newIdea.description) return;

    const ideaObj = {
      id: Date.now(),
      title: newIdea.title,
      category: newIdea.category,
      description: newIdea.description,
      author: 'John Doe', // Current logged in user
      avatar: 'JD',
      status: 'Submitted',
      votes: 1, // Author automatically upvotes their own idea
      hasVoted: true,
      comments: 0
    };

    setIdeas([ideaObj, ...ideas]);
    setIsModalOpen(false);
    setNewIdea({ title: '', category: 'Product', description: '' });
  };

  const filteredIdeas = ideas.filter(idea => {
    if (activeTab === 'all') return true;
    if (activeTab === 'my-ideas') return idea.author === 'John Doe';
    return true;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Submitted': return <span className="status-badge bg-gray text-secondary"><Clock size={12}/> Submitted</span>;
      case 'Under Review': return <span className="status-badge bg-brown-light text-primary"><Clock size={12}/> Under Review</span>;
      case 'Planned': return <span className="status-badge bg-orange-light text-warning"><Lightbulb size={12}/> Planned</span>;
      case 'Implemented': return <span className="status-badge bg-green-light text-success"><CheckCircle size={12}/> Implemented</span>;
      default: return <span className="status-badge">{status}</span>;
    }
  };

  return (
    <div className="ideas-page animate-fade-in">
      <div className="page-header mb-xl flex-between align-start">
        <div>
          <h1 className="text-2xl font-bold text-primary-color m-0">Ideas Portal</h1>
          <p className="text-secondary mt-sm">Share your suggestions, vote on colleagues' ideas, and help shape our workplace.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Submit New Idea
        </button>
      </div>

      <div className="ideas-layout">
        <div className="ideas-sidebar">
          <Card>
            <CardHeader title="Filters" icon={<Filter size={18} />} />
            <CardBody className="p-0">
              <div className="side-menu">
                <button 
                  className={`side-menu-item ${activeTab === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveTab('all')}
                >
                  <Lightbulb size={16} /> All Ideas
                </button>
                <button 
                  className={`side-menu-item ${activeTab === 'my-ideas' ? 'active' : ''}`}
                  onClick={() => setActiveTab('my-ideas')}
                >
                  <MessageSquare size={16} /> My Submissions
                </button>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="ideas-feed">
          {filteredIdeas.length === 0 ? (
            <div className="empty-state text-center py-xl">
              <Lightbulb size={48} className="text-tertiary mb-md opacity-50" />
              <h3>No ideas found</h3>
              <p className="text-secondary">You haven't submitted any ideas yet.</p>
            </div>
          ) : (
            filteredIdeas.map((idea) => (
              <Card key={idea.id} className="idea-card mb-lg animate-fade-in">
                <CardBody className="idea-card-body">
                  <div className="idea-vote-col">
                    <button 
                      className={`vote-btn ${idea.hasVoted ? 'voted' : ''}`}
                      onClick={() => handleVote(idea.id)}
                    >
                      <ThumbsUp size={24} className="vote-icon" />
                      <span className="vote-count">{idea.votes}</span>
                    </button>
                  </div>
                  
                  <div className="idea-content-col">
                    <div className="idea-header flex-between mb-sm">
                      <div className="idea-meta flex items-center gap-sm">
                        <span className="idea-category">{idea.category}</span>
                        <span className="dot-sep text-tertiary">•</span>
                        {getStatusBadge(idea.status)}
                      </div>
                    </div>
                    
                    <h3 className="idea-title m-0 mb-sm">{idea.title}</h3>
                    <p className="idea-description text-secondary mb-md">{idea.description}</p>
                    
                    <div className="idea-footer flex-between">
                      <div className="idea-author flex items-center gap-sm">
                        <div className="avatar avatar-sm bg-purple-light text-purple">{idea.avatar}</div>
                        <span className="text-sm font-medium">{idea.author}</span>
                      </div>
                      <div className="idea-comments flex items-center gap-xs text-secondary text-sm">
                        <MessageSquare size={14} /> {idea.comments} Comments
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content ideas-modal">
            <div className="modal-header">
              <h2>Submit an Idea</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="modal-body-plain">
              <form onSubmit={handleSubmitIdea}>
                <div className="form-content" style={{ padding: '20px' }}>
                  <p className="text-secondary mb-lg">Have a suggestion to improve our product, culture, or processes? We want to hear it!</p>
                  
                  <div className="grid grid-cols-2 gap-md mb-md">
                    <div className="form-group">
                      <label>Idea Title</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g., Automated Expense Reporting"
                        value={newIdea.title}
                        onChange={(e) => setNewIdea({...newIdea, title: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Category</label>
                      <select 
                        className="form-control"
                        value={newIdea.category}
                        onChange={(e) => setNewIdea({...newIdea, category: e.target.value})}
                      >
                        <option value="Product">Product & Features</option>
                        <option value="Process">Internal Processes</option>
                        <option value="Culture">Company Culture</option>
                        <option value="Facilities">Facilities & Office</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group mb-sm">
                    <label>Description</label>
                    <textarea 
                      className="form-control" 
                      rows="3" 
                      placeholder="Describe your idea in detail. What problem does it solve? How would it work?"
                      value={newIdea.description}
                      onChange={(e) => setNewIdea({...newIdea, description: e.target.value})}
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer mt-md">
                  <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Submit Idea</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
