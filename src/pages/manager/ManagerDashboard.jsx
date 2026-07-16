import React from 'react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Users, Clock, Zap, CheckCircle, AlertCircle, FileText, ArrowRight, Brain } from 'lucide-react';
import './ManagerDashboard.css';

export const ManagerDashboard = () => {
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
                <div className="approval-item">
                  <div className="flex-between w-full">
                    <div>
                      <p className="font-bold m-0">Leave Request</p>
                      <p className="text-sm text-secondary m-0">John Doe • Aug 12 - Aug 15</p>
                    </div>
                    <div className="flex gap-sm">
                      <button className="btn btn-outline btn-sm">Reject</button>
                      <button className="btn btn-primary btn-sm">Approve</button>
                    </div>
                  </div>
                </div>
                <div className="approval-item">
                  <div className="flex-between w-full">
                    <div>
                      <p className="font-bold m-0">Asset Request</p>
                      <p className="text-sm text-secondary m-0">Emily Stanton • MacBook Pro M3</p>
                    </div>
                    <div className="flex gap-sm">
                      <button className="btn btn-outline btn-sm">Reject</button>
                      <button className="btn btn-primary btn-sm">Approve</button>
                    </div>
                  </div>
                </div>
                <div className="approval-item">
                  <div className="flex-between w-full">
                    <div>
                      <p className="font-bold m-0">Opportunity Application</p>
                      <p className="text-sm text-secondary m-0">Michael Ross • Senior Developer Role</p>
                    </div>
                    <div className="flex gap-sm">
                      <button className="btn btn-outline btn-sm">Review</button>
                    </div>
                  </div>
                </div>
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
              <button className="btn-link mt-md w-full text-center flex items-center justify-center gap-xs">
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
    </div>
  );
};
