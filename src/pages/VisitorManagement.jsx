import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Users, UserPlus, Calendar, Clock, CheckCircle, Clock as ClockIcon, XCircle, Briefcase, X, QrCode } from 'lucide-react';
import './VisitorManagement.css';

const INITIAL_VISITORS = [
  {
    id: 1,
    name: 'Robert Stark',
    company: 'Winterfell Logistics',
    date: '2026-07-20',
    time: '10:00 AM',
    purpose: 'Vendor Meeting',
    status: 'Approved'
  },
  {
    id: 2,
    name: 'Dana Scully',
    company: 'FBI',
    date: '2026-07-21',
    time: '02:00 PM',
    purpose: 'Security Audit',
    status: 'Pending'
  },
  {
    id: 3,
    name: 'Gordon Freeman',
    company: 'Black Mesa',
    date: '2026-07-15',
    time: '09:00 AM',
    purpose: 'Interview',
    status: 'Checked In'
  }
];

export const VisitorManagement = () => {
  const [visitors, setVisitors] = useState(INITIAL_VISITORS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVisitor, setNewVisitor] = useState({
    name: '',
    company: '',
    email: '',
    date: '',
    time: '',
    purpose: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newVisitor.name || !newVisitor.date || !newVisitor.time) return;

    const visitorObj = {
      id: Date.now(),
      name: newVisitor.name,
      company: newVisitor.company || 'N/A',
      date: newVisitor.date,
      time: newVisitor.time,
      purpose: newVisitor.purpose || 'General Visit',
      status: 'Pending'
    };

    setVisitors([visitorObj, ...visitors]);
    setIsModalOpen(false);
    setNewVisitor({ name: '', company: '', email: '', date: '', time: '', purpose: '' });
  };

  const handleSendQrCode = (visitorId) => {
    setVisitors(visitors.map(v => 
      v.id === visitorId ? { ...v, qrSent: true } : v
    ));
    alert("QR Code access pass sent to visitor successfully!");
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending': 
        return <span className="status-badge bg-orange-light text-warning"><ClockIcon size={12}/> Pending Approval</span>;
      case 'Approved': 
        return <span className="status-badge bg-green-light text-success"><CheckCircle size={12}/> Approved</span>;
      case 'Checked In': 
        return <span className="status-badge bg-brown-light text-primary"><Users size={12}/> Checked In</span>;
      case 'Denied': 
        return <span className="status-badge bg-red-light text-danger"><XCircle size={12}/> Denied</span>;
      default: 
        return <span className="status-badge">{status}</span>;
    }
  };

  return (
    <div className="visitor-page animate-fade-in">
      <div className="page-header mb-xl flex-between align-start">
        <div>
          <h1 className="text-2xl font-bold text-primary-color m-0">Visitor Management</h1>
          <p className="text-secondary mt-sm">Register upcoming guests and track their approval status.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <UserPlus size={18} /> Register New Visitor
        </button>
      </div>

      <Card>
        <CardHeader title="My Registered Visitors" icon={<Users size={18} />} />
        <CardBody className="p-0">
          <div className="table-responsive">
            <table className="visitor-table">
              <thead>
                <tr>
                  <th>Visitor Details</th>
                  <th>Date & Time</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visitors.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-xl text-secondary">
                      <Users size={48} className="opacity-20 mb-md mx-auto block" />
                      <p>You have no registered visitors.</p>
                    </td>
                  </tr>
                ) : (
                  visitors.map(visitor => (
                    <tr key={visitor.id} className="animate-fade-in">
                      <td>
                        <div className="visitor-info-cell">
                          <div className="avatar avatar-sm bg-gray text-secondary">
                            {visitor.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold m-0">{visitor.name}</p>
                            <p className="text-sm text-secondary m-0 flex items-center gap-xs">
                              <Briefcase size={12} /> {visitor.company}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="visitor-time-cell text-secondary">
                          <span className="flex items-center gap-xs"><Calendar size={14}/> {visitor.date}</span>
                          <span className="flex items-center gap-xs"><Clock size={14}/> {visitor.time}</span>
                        </div>
                      </td>
                      <td className="text-secondary">{visitor.purpose}</td>
                      <td>{getStatusBadge(visitor.status)}</td>
                      <td>
                        {visitor.status === 'Approved' ? (
                          visitor.qrSent ? (
                            <span className="text-sm text-success flex items-center gap-xs font-medium">
                              <CheckCircle size={14} /> Sent
                            </span>
                          ) : (
                            <button 
                              className="btn btn-outline btn-sm text-primary border-primary"
                              onClick={() => handleSendQrCode(visitor.id)}
                            >
                              <QrCode size={14} /> Send QR Code
                            </button>
                          )
                        ) : (
                          <span className="text-sm text-tertiary">N/A</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content visitor-modal">
            <div className="modal-header">
              <h2>Register New Visitor</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="modal-body-plain">
              <form onSubmit={handleSubmit}>
                <div className="form-content" style={{ padding: '20px' }}>
                  <p className="text-secondary mb-lg">Please provide the details of your guest. Security requires at least 24 hours notice for standard approvals.</p>
                  
                  <div className="form-row">
                    <div className="form-group mb-sm">
                      <label>Full Name *</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g., John Doe"
                        value={newVisitor.name}
                        onChange={(e) => setNewVisitor({...newVisitor, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group mb-sm">
                      <label>Company</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g., Acme Corp"
                        value={newVisitor.company}
                        onChange={(e) => setNewVisitor({...newVisitor, company: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group mb-sm">
                      <label>Date of Visit *</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        value={newVisitor.date}
                        onChange={(e) => setNewVisitor({...newVisitor, date: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group mb-sm">
                      <label>Arrival Time *</label>
                      <input 
                        type="time" 
                        className="form-control" 
                        value={newVisitor.time}
                        onChange={(e) => setNewVisitor({...newVisitor, time: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group mb-sm">
                      <label>Email (Optional)</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="john@example.com"
                        value={newVisitor.email}
                        onChange={(e) => setNewVisitor({...newVisitor, email: e.target.value})}
                      />
                    </div>
                    <div className="form-group mb-sm">
                      <label>Purpose of Visit</label>
                      <select 
                        className="form-control"
                        value={newVisitor.purpose}
                        onChange={(e) => setNewVisitor({...newVisitor, purpose: e.target.value})}
                      >
                        <option value="Meeting">Internal Meeting</option>
                        <option value="Interview">Interview</option>
                        <option value="Vendor">Vendor / Contractor</option>
                        <option value="Personal">Personal Guest</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="modal-footer mt-md">
                  <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Submit Request</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
