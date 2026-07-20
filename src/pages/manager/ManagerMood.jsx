import React, { useState } from 'react';
import { HeartPulse, Activity, AlertOctagon, TrendingDown, Calendar, MessageCircle, UserX, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerMood.css';

// Mock Data
const metrics = {
  averageMood: 6.8, // out of 10
  trend: '-0.4', // change from last week
  burnoutRisk: 'Moderate', // Low, Moderate, High
  highRiskCount: 3
};

const highRiskEmployees = [
  { id: 101, name: 'Alice Smith', role: 'Frontend Dev', riskLevel: 'Critical', primaryStressor: 'Excessive Overtime (50+ hrs/wk)', lastMood: 'Overwhelmed', avatar: 'AS' },
  { id: 102, name: 'Bob Johnson', role: 'Backend Dev', riskLevel: 'High', primaryStressor: 'Missed Deadlines / High Pressure', lastMood: 'Stressed', avatar: 'BJ' },
  { id: 103, name: 'Diana Evans', role: 'Product Manager', riskLevel: 'High', primaryStressor: 'Continuous Context Switching', lastMood: 'Exhausted', avatar: 'DE' }
];

const anonymousFeed = [
  { id: 1, mood: 'Stressed', note: "The upcoming release deadlines feel unrealistic.", time: "2 hours ago", color: 'var(--status-danger)' },
  { id: 2, mood: 'Neutral', note: "Doing okay, but feeling a bit disconnected from the team.", time: "5 hours ago", color: 'var(--status-warning)' },
  { id: 3, mood: 'Happy', note: "Really enjoyed the team sync today!", time: "1 day ago", color: 'var(--status-success)' },
  { id: 4, mood: 'Overwhelmed', note: "Too many meetings, not enough focus time.", time: "1 day ago", color: 'var(--status-danger)' },
  { id: 5, mood: 'Exhausted', note: "Worked late three days this week.", time: "2 days ago", color: 'var(--status-danger)' }
];

// Simple bar chart mock data for the last 4 weeks
const weeklyTrend = [
  { week: 'W1', score: 7.8, label: 'Week 1' },
  { week: 'W2', score: 7.5, label: 'Week 2' },
  { week: 'W3', score: 7.2, label: 'Week 3' },
  { week: 'W4', score: 6.8, label: 'Week 4 (Current)' }
];

export const ManagerMood = () => {
  const [meetingScheduled, setMeetingScheduled] = useState(new Set());

  const [modalState, setModalState] = useState({ isOpen: false, empName: '', empId: null });

  const handleSchedule = (id, name) => {
    setModalState({ isOpen: true, empName: name, empId: id });
  };

  const confirmSchedule = () => {
    setMeetingScheduled(new Set([...meetingScheduled, modalState.empId]));
    setModalState({ isOpen: false, empName: '', empId: null });
  };

  const getRiskColor = (level) => {
    if (level === 'Critical') return 'var(--status-danger)';
    if (level === 'High') return 'var(--status-warning)';
    return 'var(--text-secondary)';
  };

  return (
    <div className="manager-mood-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <HeartPulse size={28} /> Mood & Burnout Analytics
        </h1>
        <p className="text-secondary mt-sm m-0">Monitor team wellbeing, identify burnout risks, and support your employees.</p>
      </div>

      {/* Top Level Metrics */}
      <div className="mood-stats-grid mb-xl">
        <div className="stat-card">
          <div className="stat-icon bg-primary-light text-primary"><Activity size={24} /></div>
          <div className="flex-1">
            <p className="stat-label">Average Team Mood</p>
            <div className="flex items-end gap-sm">
              <h2 className="stat-value">{metrics.averageMood}<span className="text-sm text-tertiary font-normal">/10</span></h2>
              <span className="trend-badge negative"><TrendingDown size={14} /> {metrics.trend}</span>
            </div>
          </div>
        </div>
        <div className="stat-card border-warning">
          <div className="stat-icon bg-warning-light text-warning"><AlertOctagon size={24} /></div>
          <div>
            <p className="stat-label text-warning font-bold">Overall Burnout Risk</p>
            <h2 className="stat-value text-warning">{metrics.burnoutRisk}</h2>
          </div>
        </div>
        <div className="stat-card border-danger">
          <div className="stat-icon bg-danger-light text-danger"><UserX size={24} /></div>
          <div>
            <p className="stat-label text-danger font-bold">High-Risk Employees</p>
            <h2 className="stat-value text-danger">{metrics.highRiskCount} Needs Support</h2>
          </div>
        </div>
      </div>

      <div className="mood-dashboard-grid">
        {/* Left Column: Trend & High Risk */}
        <div className="mood-left-col">
          {/* Trend Chart */}
          <Card className="mb-xl">
            <CardHeader title="4-Week Mood Trend" />
            <CardBody>
              <div className="mock-chart-container">
                <div className="chart-y-axis">
                  <span>10</span>
                  <span>7.5</span>
                  <span>5</span>
                  <span>2.5</span>
                  <span>0</span>
                </div>
                <div className="chart-bars">
                  {weeklyTrend.map((data, idx) => (
                    <div key={idx} className="chart-bar-group">
                      <div className="chart-bar-wrapper">
                        <div 
                          className={`chart-bar ${idx === weeklyTrend.length - 1 ? 'current' : ''}`} 
                          style={{ height: `${(data.score / 10) * 100}%` }}
                        >
                          <span className="bar-tooltip">{data.score}</span>
                        </div>
                      </div>
                      <span className="chart-x-label">{data.week}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center text-sm text-secondary mt-md">
                Team mood has been steadily declining over the past month. Intervention is recommended.
              </p>
            </CardBody>
          </Card>

          {/* High Risk Dashboard */}
          <Card className="border-danger">
            <CardHeader 
              title={<span className="flex items-center gap-sm text-danger"><AlertTriangle size={18} /> High-Risk Employees</span>} 
            />
            <CardBody className="p-0">
              <div className="high-risk-list">
                {highRiskEmployees.map(emp => (
                  <div key={emp.id} className="risk-item">
                    <div className="risk-header">
                      <div className="flex items-center gap-sm">
                        <div className="emp-avatar">{emp.avatar}</div>
                        <div>
                          <h4 className="m-0 font-bold text-md">{emp.name}</h4>
                          <span className="text-xs text-secondary">{emp.role}</span>
                        </div>
                      </div>
                      <span className="risk-badge" style={{ backgroundColor: `${getRiskColor(emp.riskLevel)}15`, color: getRiskColor(emp.riskLevel) }}>
                        {emp.riskLevel} Risk
                      </span>
                    </div>
                    
                    <div className="risk-details">
                      <div className="detail-row">
                        <span className="detail-label">Primary Stressor:</span>
                        <span className="detail-value text-primary-color font-medium">{emp.primaryStressor}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Recent Mood:</span>
                        <span className="detail-value">{emp.lastMood}</span>
                      </div>
                    </div>

                    <button 
                      className={`btn w-full mt-md flex items-center justify-center gap-xs ${meetingScheduled.has(emp.id) ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => handleSchedule(emp.id, emp.name)}
                      disabled={meetingScheduled.has(emp.id)}
                    >
                      {meetingScheduled.has(emp.id) ? (
                        <><Calendar size={16} /> 1-on-1 Initiated</>
                      ) : (
                        <><Calendar size={16} /> Schedule 1-on-1</>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Right Column: Anonymous Feed */}
        <div className="mood-right-col">
          <Card className="h-full">
            <CardHeader 
              title={<span className="flex items-center gap-sm"><MessageCircle size={18} /> Recent Check-ins (Anonymous)</span>} 
            />
            <CardBody className="p-0">
              <div className="anonymous-feed">
                {anonymousFeed.map(feed => (
                  <div key={feed.id} className="anon-feed-item">
                    <div className="flex-between mb-xs">
                      <span className="mood-tag" style={{ color: feed.color, borderColor: feed.color, backgroundColor: `${feed.color}10` }}>
                        {feed.mood}
                      </span>
                      <span className="text-xs text-tertiary">{feed.time}</span>
                    </div>
                    <p className="m-0 text-sm italic text-secondary">"{feed.note}"</p>
                  </div>
                ))}
                
                <div className="p-md text-center">
                  <button className="btn-link flex items-center justify-center gap-xs mx-auto">
                    View Older Logs <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Schedule Modal */}
      {modalState.isOpen && (
        <div className="modal-overlay">
          <div className="modal-content animate-slide-up" style={{ maxWidth: '400px', padding: '24px' }}>
            <h2 className="m-0 mb-sm text-xl font-bold text-primary-color flex items-center gap-sm">
              <Calendar size={24} /> Schedule 1-on-1
            </h2>
            <p className="text-secondary mb-lg">
              Initiating 1-on-1 scheduling flow for <strong className="text-primary-color">{modalState.empName}</strong>. An invite will be drafted.
            </p>
            <div className="flex justify-end gap-sm">
              <button className="btn btn-outline" onClick={() => setModalState({ isOpen: false, empName: '', empId: null })}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmSchedule}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
