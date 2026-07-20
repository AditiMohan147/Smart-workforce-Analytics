import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Users, Clock, Zap, CheckCircle, AlertCircle, FileText, ArrowRight, Brain } from 'lucide-react';
import './ManagerDashboard.css';

export const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [reviewingItem, setReviewingItem] = useState(null);
  const [approvals, setApprovals] = useState([
    { id: 1, type: 'Leave Request', details: 'John Doe • Aug 12 - Aug 15', action: 'Approve', content: 'John Doe is requesting 4 days of PTO for a family vacation.' },
    { id: 2, type: 'Asset Request', details: 'Emily Stanton • MacBook Pro M3', action: 'Approve', content: 'Emily Stanton needs a new MacBook Pro M3 for intensive UI design workloads.' },
    { id: 3, type: 'Opportunity Application', details: 'Michael Ross • Senior Developer Role', action: 'Review', content: 'Michael Ross has applied for the Senior Developer internal role. His current performance score is 92%. Attached: Resume.pdf' }
  ]);

  const handleAction = (id, action) => {
    if (action === 'review') {
      const item = approvals.find(a => a.id === id);
      setReviewingItem(item);
      return;
    }
    // Approve or Reject removes it
    setApprovals(approvals.filter(item => item.id !== id));
    if (reviewingItem && reviewingItem.id === id) {
      setReviewingItem(null);
    }
  };
  return (
    <div className="manager-dashboard animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color">Manager Dashboard</h1>
        <p className="text-secondary mt-sm">Overview of team performance, availability, and pending tasks.</p>
      </div>

      {/* Top Stats Row */}
      <div className="stats-grid mb-xl">
        <Card className="stat-card">
          <CardBody className="flex items-center gap-md">
            <div className="stat-icon-wrapper bg-blue-light text-primary">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-secondary m-0">Team Members</p>
              <h2 className="text-2xl font-bold m-0">24</h2>
              <p className="text-xs text-success m-0 mt-xs">20 Active Today</p>
            </div>
          </CardBody>
        </Card>

        <Card className="stat-card">
          <CardBody className="flex items-center gap-md">
            <div className="stat-icon-wrapper bg-orange-light text-warning">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-secondary m-0">Pending Approvals</p>
              <h2 className="text-2xl font-bold m-0">7</h2>
              <p className="text-xs text-secondary m-0 mt-xs">Needs attention</p>
            </div>
          </CardBody>
        </Card>

        <Card className="stat-card">
          <CardBody className="flex items-center gap-md">
            <div className="stat-icon-wrapper bg-green-light text-success">
              <Zap size={24} />
            </div>
            <div>
              <p className="text-sm text-secondary m-0">Team Productivity</p>
              <h2 className="text-2xl font-bold m-0">88%</h2>
              <p className="text-xs text-success m-0 mt-xs">+3% this week</p>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="dashboard-grid">
        {/* Main Column */}
        <div className="main-col">
          {/* AI Insights */}
          <Card className="mb-xl border-primary ai-insights-card">
            <CardHeader 
              title={<span className="flex items-center gap-sm"><Brain size={18} className="text-primary"/> Smart Insights</span>} 
            />
            <CardBody>
              <ul className="insights-list">
                <li>
                  <strong>Burnout Risk:</strong> 2 team members (David, Sarah) have logged excessive hours this week. Consider redistributing their tasks.
                </li>
                <li>
                  <strong>Skill Gap:</strong> Upcoming Project Alpha requires 'React Native' expertise. Only 1 team member currently has this skill.
                </li>
                <li>
                  <strong>Availability:</strong> Friday afternoon has low availability due to multiple overlapping leave requests.
                </li>
              </ul>
            </CardBody>
          </Card>

          {/* Pending Approvals */}
          <Card>
            <CardHeader title="Pending Approvals" icon={<CheckCircle size={18} />} />
            <CardBody className="p-0">
              <div className="approval-list">
                {approvals.map(item => (
                  <div key={item.id} className="approval-item">
                    <div className="flex-between w-full">
                      <div>
                        <p className="font-bold m-0">{item.type}</p>
                        <p className="text-sm text-secondary m-0">{item.details}</p>
                      </div>
                      <div className="flex gap-sm">
                        {item.action === 'Approve' ? (
                          <>
                            <button className="btn btn-outline btn-sm" onClick={() => handleAction(item.id, 'review')}>Review</button>
                            <button className="btn btn-outline btn-sm text-danger" onClick={() => handleAction(item.id, 'reject')} style={{ borderColor: 'var(--status-danger, #ef4444)' }}>Reject</button>
                            <button className="btn btn-primary btn-sm" onClick={() => handleAction(item.id, 'approve')}>Approve</button>
                          </>
                        ) : (
                          <button className="btn btn-outline btn-sm" onClick={() => handleAction(item.id, 'review')}>Review</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {approvals.length === 0 && (
                  <p className="text-secondary text-sm p-md m-0 text-center">No pending approvals.</p>
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Sidebar Column */}
        <div className="side-col">
          {/* Quick Availability */}
          <Card className="mb-xl">
            <CardHeader title="Today's Availability" />
            <CardBody>
              <div className="availability-summary">
                <div className="avail-row flex-between mb-sm">
                  <span className="flex items-center gap-xs"><span className="dot bg-success"></span> Available</span>
                  <span className="font-bold">14</span>
                </div>
                <div className="avail-row flex-between mb-sm">
                  <span className="flex items-center gap-xs"><span className="dot bg-warning"></span> In Meetings</span>
                  <span className="font-bold">6</span>
                </div>
                <div className="avail-row flex-between mb-sm">
                  <span className="flex items-center gap-xs"><span className="dot bg-primary"></span> WFH</span>
                  <span className="font-bold">2</span>
                </div>
                <div className="avail-row flex-between">
                  <span className="flex items-center gap-xs"><span className="dot bg-gray"></span> On Leave</span>
                  <span className="font-bold">2</span>
                </div>
              </div>
              <button 
                className="btn btn-outline mt-md w-full justify-center flex items-center gap-xs"
                onClick={() => navigate('/manager/availability')}
              >
                View Full Availability <ArrowRight size={14} />
              </button>
            </CardBody>
          </Card>

          {/* Upcoming Team Tasks */}
          <Card>
            <CardHeader title="Upcoming Deadlines" icon={<AlertCircle size={18} />} />
            <CardBody>
              <ul className="deadline-list">
                <li className="mb-md">
                  <p className="font-bold m-0 text-sm">Q3 Performance Reviews</p>
                  <p className="text-xs text-danger m-0">Due in 2 days</p>
                </li>
                <li className="mb-md">
                  <p className="font-bold m-0 text-sm">Project Phoenix Alpha Release</p>
                  <p className="text-xs text-warning m-0">Due in 5 days</p>
                </li>
                <li>
                  <p className="font-bold m-0 text-sm">Security Training Compliance</p>
                  <p className="text-xs text-secondary m-0">Due next week</p>
                </li>
              </ul>
            </CardBody>
          </Card>
        </div>
      </div>

      {reviewingItem && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="modal-content" style={{ backgroundColor: 'var(--bg-surface, #fff)', padding: '1.5rem', borderRadius: '12px', width: '90%', maxWidth: '500px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
            <h2 className="text-xl font-bold mb-sm">{reviewingItem.type}</h2>
            <p className="text-sm text-secondary mb-md">{reviewingItem.details}</p>
            
            <div className="bg-light p-md border-radius-md mb-lg" style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0', minHeight: '100px' }}>
              <p className="m-0 text-sm">{reviewingItem.content}</p>
            </div>
            
            <div className="flex gap-md justify-end">
              <button className="btn btn-outline" onClick={() => setReviewingItem(null)}>Close</button>
              <button className="btn btn-outline text-danger" onClick={() => handleAction(reviewingItem.id, 'reject')} style={{ borderColor: 'var(--status-danger, #ef4444)' }}>Reject</button>
              <button className="btn btn-primary" onClick={() => handleAction(reviewingItem.id, 'approve')}>Approve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
