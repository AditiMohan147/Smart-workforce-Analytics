import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Timeline, TimelineItem } from '../components/ui/Timeline';
import { Laptop, Monitor, Headphones, AlertTriangle, CheckCircle, Package, Calendar, X } from 'lucide-react';
import './AssetManagement.css';

const MOCK_ASSETS = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    serialNumber: 'MBP-2024-8921',
    issuedDate: '2024-03-15',
    status: 'Active',
    icon: <Laptop size={32} />,
    color: 'primary'
  },
  {
    id: 2,
    name: 'Dell UltraSharp 27"',
    serialNumber: 'DELL-MON-445',
    issuedDate: '2024-03-20',
    status: 'Active',
    icon: <Monitor size={32} />,
    color: 'success'
  },
  {
    id: 3,
    name: 'Jabra Evolve2 65 Headset',
    serialNumber: 'JAB-EV-9901',
    issuedDate: '2025-01-10',
    status: 'In Repair',
    icon: <Headphones size={32} />,
    color: 'warning'
  }
];

const MOCK_HISTORY = [
  {
    id: 1,
    title: 'Raised Issue: Jabra Evolve2 Headset',
    date: 'Feb 15, 2026',
    description: 'Reported issue with microphone not picking up sound clearly. Status: In Repair.',
    icon: <AlertTriangle size={16} />
  },
  {
    id: 2,
    title: 'Asset Assigned: Jabra Evolve2 Headset',
    date: 'Jan 10, 2025',
    description: 'New wireless headset assigned for remote meetings.',
    icon: <Package size={16} />
  },
  {
    id: 3,
    title: 'Asset Assigned: Dell UltraSharp 27"',
    date: 'Mar 20, 2024',
    description: 'Secondary monitor assigned for home office setup.',
    icon: <Package size={16} />
  },
  {
    id: 4,
    title: 'Asset Assigned: MacBook Pro 16"',
    date: 'Mar 15, 2024',
    description: 'Primary work laptop assigned upon joining.',
    icon: <Package size={16} />,
    isLast: true
  }
];

export const AssetManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assetName, setAssetName] = useState('');
  const [issueDescription, setIssueDescription] = useState('');

  const handleRaiseIssue = (e) => {
    e.preventDefault();
    if (!assetName || !issueDescription) return;
    
    // In a real app, this would submit the request to a backend.
    alert(`Issue raised for asset: ${assetName}\n${issueDescription}`);
    
    setIsModalOpen(false);
    setAssetName('');
    setIssueDescription('');
  };

  return (
    <div className="asset-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Employee Asset Management</h1>
        <p className="text-secondary mt-sm" style={{ marginBottom: '32px' }}>View assigned assets, request repairs, and check asset history.</p>
      </div>

      <div className="asset-grid">
        <div className="asset-main-column">
          <Card>
            <CardHeader 
              title="Assigned Assets" 
              action={
                <button 
                  className="btn btn-primary" 
                  onClick={() => setIsModalOpen(true)}
                >
                  <AlertTriangle size={16} /> Report Issue
                </button>
              } 
            />
            <CardBody>
              <div className="assets-list">
                {MOCK_ASSETS.map(asset => (
                  <div key={asset.id} className="asset-item-card">
                    <div className={`asset-icon-wrapper bg-${asset.color}-light text-${asset.color}`}>
                      {asset.icon}
                    </div>
                    <div className="asset-details">
                      <h4 className="asset-name">{asset.name}</h4>
                      <p className="asset-serial">SN: {asset.serialNumber}</p>
                      <div className="asset-meta">
                        <span className="asset-date">
                          <Calendar size={14} /> Issued: {asset.issuedDate}
                        </span>
                        <span className={`asset-status status-${asset.status.replace(' ', '-').toLowerCase()}`}>
                          {asset.status === 'Active' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                          {asset.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="asset-side-column">
          <Card>
            <CardHeader title="Asset History" />
            <CardBody>
              <Timeline>
                {MOCK_HISTORY.map((item) => (
                  <TimelineItem 
                    key={item.id}
                    title={item.title}
                    date={item.date}
                    description={item.description}
                    icon={item.icon}
                    isLast={item.isLast}
                  />
                ))}
              </Timeline>
            </CardBody>
          </Card>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content issue-modal">
            <div className="modal-header">
              <h2>Raise Asset Issue</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleRaiseIssue} className="modal-body-plain" style={{ padding: '20px' }}>
              <div className="form-group mb-md">
                <label>Asset Name / Serial Number</label>
                <input 
                  type="text"
                  className="form-control" 
                  value={assetName} 
                  onChange={(e) => setAssetName(e.target.value)}
                  placeholder="Enter asset name or serial number"
                  required
                />
              </div>
              <div className="form-group mb-md">
                <label>Describe the Issue</label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  value={issueDescription} 
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="Please describe what went wrong..."
                  required
                ></textarea>
              </div>
              <div className="modal-footer mt-lg">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
