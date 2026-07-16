import React, { useState } from 'react';
import { UserCheck, Clock, Calendar, Briefcase, CheckCircle, XCircle, QrCode, Mail, X } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerVisitors.css';

// Mock Data
const initialVisitors = [
  { id: 1, visitorName: 'John Doe', company: 'Acme Corp', host: 'Alice Smith', date: '2026-07-20', time: '10:00 AM', purpose: 'Vendor Meeting', status: 'Pending' },
  { id: 2, visitorName: 'Jane Smith', company: 'TechSolutions', host: 'Bob Johnson', date: '2026-07-21', time: '02:00 PM', purpose: 'Software Demo', status: 'Pending' },
  { id: 3, visitorName: 'Michael Brown', company: 'Freelance', host: 'Charlie Davis', date: '2026-07-18', time: '09:00 AM', purpose: 'Contractor Work', status: 'Approved' },
  { id: 4, visitorName: 'Sarah Wilson', company: 'Candidate', host: 'Diana Evans', date: '2026-07-15', time: '11:00 AM', purpose: 'Interview', status: 'Approved' },
];

export const ManagerVisitors = () => {
  const [visitors, setVisitors] = useState(initialVisitors);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);

  const handleApprove = (id) => {
    setVisitors(visitors.map(v => 
      v.id === id ? { ...v, status: 'Approved' } : v
    ));
    
    // Automatically open QR generation modal for the approved visitor
    const visitor = visitors.find(v => v.id === id);
    if (visitor) {
      setSelectedVisitor({ ...visitor, status: 'Approved' });
      setQrModalOpen(true);
    }
  };

  const handleDeny = (id) => {
    setVisitors(visitors.map(v => 
      v.id === id ? { ...v, status: 'Denied' } : v
    ));
  };

  const handleEmailQR = () => {
    alert(`QR Code pass successfully emailed to ${selectedVisitor.visitorName}!`);
    setQrModalOpen(false);
    setSelectedVisitor(null);
  };

  const pendingVisitors = visitors.filter(v => v.status === 'Pending');
  const upcomingVisitors = visitors.filter(v => v.status === 'Approved');

  return (
    <div className="manager-visitors-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <UserCheck size={28} /> Visitor Management
        </h1>
        <p className="text-secondary mt-sm m-0">Review visitor requests and generate digital building access passes.</p>
      </div>

      <div className="visitors-grid">
        {/* Left Column: Pending Requests */}
        <div className="pending-col">
          <h2 className="text-xl font-bold mb-md flex items-center gap-xs text-warning">
            <Clock size={20} /> Pending Approvals ({pendingVisitors.length})
          </h2>
          
          <div className="flex flex-col gap-md">
            {pendingVisitors.map(visitor => (
              <Card key={visitor.id} className="visitor-card">
                <CardBody className="p-lg">
                  <div className="flex-between mb-sm">
                    <h3 className="m-0 text-lg text-primary-color">{visitor.visitorName}</h3>
                    <span className="badge warning outline">Pending</span>
                  </div>
                  
                  <div className="visitor-details mb-md">
                    <div className="detail-item">
                      <Briefcase size={14} className="text-secondary" /> 
                      <span className="text-sm font-bold">{visitor.company}</span>
                    </div>
                    <div className="detail-item">
                      <UserCheck size={14} className="text-secondary" /> 
                      <span className="text-sm text-secondary">Host: {visitor.host}</span>
                    </div>
                    <div className="detail-item mt-xs">
                      <Calendar size={14} className="text-secondary" /> 
                      <span className="text-sm text-secondary">{visitor.date} at {visitor.time}</span>
                    </div>
                  </div>

                  <div className="purpose-box bg-main p-sm rounded mb-md">
                    <span className="text-xs font-bold text-secondary block mb-xs">Purpose of Visit:</span>
                    <span className="text-sm">{visitor.purpose}</span>
                  </div>

                  <div className="flex gap-sm">
                    <button 
                      className="btn flex-1 bg-success text-white hover:opacity-90 flex items-center justify-center gap-xs"
                      onClick={() => handleApprove(visitor.id)}
                    >
                      <CheckCircle size={16} /> Approve
                    </button>
                    <button 
                      className="btn btn-outline flex-1 text-danger border-danger hover:bg-danger-light flex items-center justify-center gap-xs"
                      onClick={() => handleDeny(visitor.id)}
                    >
                      <XCircle size={16} /> Deny
                    </button>
                  </div>
                </CardBody>
              </Card>
            ))}
            
            {pendingVisitors.length === 0 && (
              <div className="empty-state p-xl text-center border dashed rounded text-tertiary">
                <CheckCircle size={48} className="mx-auto mb-md opacity-50" />
                <p>All caught up! No pending visitor requests.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Approved / Upcoming */}
        <div className="upcoming-col">
          <h2 className="text-xl font-bold mb-md flex items-center gap-xs text-success">
            <Calendar size={20} /> Upcoming Visitors
          </h2>
          
          <Card>
            <CardBody className="p-0">
              <div className="upcoming-list">
                {upcomingVisitors.map(visitor => (
                  <div key={visitor.id} className="upcoming-item flex-between p-md border-b border-light">
                    <div>
                      <h4 className="m-0 text-md">{visitor.visitorName}</h4>
                      <span className="text-xs text-secondary">{visitor.company} • Host: {visitor.host}</span>
                      <div className="text-xs text-primary-color font-bold mt-xs">{visitor.date} @ {visitor.time}</div>
                    </div>
                    
                    <button 
                      className="btn btn-outline text-sm py-xs px-sm flex items-center gap-xs"
                      onClick={() => { setSelectedVisitor(visitor); setQrModalOpen(true); }}
                    >
                      <QrCode size={14} /> View Pass
                    </button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* QR Code Pass Modal */}
      {qrModalOpen && selectedVisitor && (
        <div className="modal-overlay">
          <div className="modal-content qr-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg border-b pb-md">
              <h2 className="m-0 text-xl font-bold flex items-center gap-sm">
                Digital Visitor Pass
              </h2>
              <button className="icon-btn" onClick={() => setQrModalOpen(false)}><X size={24} /></button>
            </div>

            <div className="qr-pass-container">
              <div className="pass-header bg-primary text-white p-md text-center">
                <h3 className="m-0 text-lg">{selectedVisitor.visitorName}</h3>
                <span className="text-sm opacity-80">{selectedVisitor.company}</span>
              </div>
              
              <div className="pass-body p-xl bg-white text-center">
                <div className="mock-qr-code mx-auto mb-lg">
                  {/* CSS Generated QR Pattern Placeholder */}
                  <div className="qr-pattern"></div>
                </div>
                
                <h4 className="m-0 text-xl font-bold text-gray-800">VALID FOR ENTRY</h4>
                <p className="text-md text-gray-600 mt-xs mb-lg">{selectedVisitor.date}</p>
                
                <div className="pass-details bg-gray-50 p-md rounded text-left">
                  <div className="flex-between mb-xs">
                    <span className="text-xs text-gray-500 font-bold uppercase">Host</span>
                    <span className="text-sm text-gray-800 font-bold">{selectedVisitor.host}</span>
                  </div>
                  <div className="flex-between">
                    <span className="text-xs text-gray-500 font-bold uppercase">Purpose</span>
                    <span className="text-sm text-gray-800">{selectedVisitor.purpose}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-sm mt-xl">
              <button className="btn btn-primary w-full flex items-center justify-center gap-xs" onClick={handleEmailQR}>
                <Mail size={18} /> Email Pass to Visitor
              </button>
              <button className="btn btn-outline w-full" onClick={() => setQrModalOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
