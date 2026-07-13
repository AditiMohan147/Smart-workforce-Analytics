import React from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Users, Briefcase, Award, TrendingUp } from 'lucide-react';
import './Dashboard.css';

export const Dashboard = () => {
  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="text-xl">Welcome back, John!</h1>
          <p className="text-muted">Here is what's happening in your workspace today.</p>
        </div>
      </div>
      
      <div className="stats-grid">
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-blue-light">
              <Users size={24} className="text-primary" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Team Members</p>
              <h3 className="stat-value">12</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-green-light">
              <Briefcase size={24} className="text-success" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Open Projects</p>
              <h3 className="stat-value">4</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-orange-light">
              <Award size={24} className="text-warning" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Certifications</p>
              <h3 className="stat-value">3 Active</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="stat-card">
          <CardBody className="stat-card-body">
            <div className="stat-icon-wrapper bg-purple-light">
              <TrendingUp size={24} className="text-purple" />
            </div>
            <div className="stat-content">
              <p className="stat-label">Productivity Score</p>
              <h3 className="stat-value">92%</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="dashboard-grid">
        <Card className="main-chart-card">
          <CardHeader title="Recent Activity" />
          <CardBody>
            <div className="placeholder-chart flex items-center justify-center text-muted">
              Activity chart will be rendered here
            </div>
          </CardBody>
        </Card>
        
        <Card className="side-card">
          <CardHeader title="Upcoming Tasks" />
          <CardBody>
            <ul className="task-list">
              <li className="task-item">
                <div className="task-indicator"></div>
                <div className="task-details">
                  <p className="task-title">Complete React Training</p>
                  <p className="task-time text-xs text-muted">Today, 2:00 PM</p>
                </div>
              </li>
              <li className="task-item">
                <div className="task-indicator bg-warning"></div>
                <div className="task-details">
                  <p className="task-title">Submit Timesheet</p>
                  <p className="task-time text-xs text-muted">Tomorrow</p>
                </div>
              </li>
              <li className="task-item">
                <div className="task-indicator bg-danger"></div>
                <div className="task-details">
                  <p className="task-title">Renew AWS Certification</p>
                  <p className="task-time text-xs text-muted">In 3 days</p>
                </div>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
