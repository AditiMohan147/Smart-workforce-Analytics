import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Calendar as CalendarIcon, Clock, MapPin, AlertCircle, RefreshCw, X, CheckCircle } from 'lucide-react';
import './ShiftSchedule.css';

const MOCK_SHIFTS = [
  {
    id: 1,
    date: 'Mon, Oct 12',
    time: '09:00 AM - 05:00 PM',
    role: 'Primary Support',
    location: 'Building A, Floor 3',
    status: 'Confirmed',
    handover: 'Sarah Jenkins'
  },
  {
    id: 2,
    date: 'Tue, Oct 13',
    time: '09:00 AM - 05:00 PM',
    role: 'Primary Support',
    location: 'Building A, Floor 3',
    status: 'Confirmed',
    handover: 'Mike Ross'
  },
  {
    id: 3,
    date: 'Wed, Oct 14',
    time: '12:00 PM - 08:00 PM',
    role: 'Secondary Escalation',
    location: 'Remote',
    status: 'Pending Change',
    handover: 'Alice Chen'
  },
  {
    id: 4,
    date: 'Thu, Oct 15',
    time: '09:00 AM - 05:00 PM',
    role: 'Primary Support',
    location: 'Building A, Floor 3',
    status: 'Confirmed',
    handover: 'Bob Smith'
  },
  {
    id: 5,
    date: 'Fri, Oct 16',
    time: '09:00 AM - 05:00 PM',
    role: 'Primary Support',
    location: 'Building A, Floor 3',
    status: 'Confirmed',
    handover: 'Sarah Jenkins'
  }
];

export const ShiftSchedule = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState(null);
  const [requestData, setRequestData] = useState({ reason: 'swap', specificPerson: '', comments: '' });

  const handleOpenModal = (shift) => {
    setSelectedShift(shift);
    setIsModalOpen(true);
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    alert(`Shift change requested for ${selectedShift.date}.\nReason: ${requestData.reason}`);
    setIsModalOpen(false);
    setSelectedShift(null);
    setRequestData({ reason: 'swap', specificPerson: '', comments: '' });
  };

  return (
    <div className="shift-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Shift Schedule</h1>
        <p className="text-secondary mt-sm">View your upcoming shifts and manage your availability.</p>
      </div>

      <div className="schedule-container">
        <Card>
          <CardHeader title="My Upcoming Shifts" subtitle="Next 7 Days" icon={<CalendarIcon size={18} />} />
          <CardBody className="p-0">
            <div className="shift-list">
              {MOCK_SHIFTS.map((shift) => (
                <div key={shift.id} className="shift-item">
                  <div className="shift-date-block">
                    <span className="shift-day">{shift.date.split(',')[0]}</span>
                    <span className="shift-date-full">{shift.date.split(',')[1]}</span>
                  </div>
                  
                  <div className="shift-details">
                    <div className="shift-time">
                      <Clock size={16} className="text-tertiary" />
                      <span className="font-medium">{shift.time}</span>
                    </div>
                    <div className="shift-meta">
                      <span className="shift-role">{shift.role}</span>
                      <span className="dot-sep">•</span>
                      <span className="shift-location">
                        <MapPin size={14} className="text-tertiary mr-xs" style={{ display: 'inline' }} />
                        {shift.location}
                      </span>
                    </div>
                    <p className="shift-handover text-sm text-secondary m-0 mt-xs">Handover to: {shift.handover}</p>
                  </div>
                  
                  <div className="shift-actions">
                    {shift.status === 'Confirmed' ? (
                      <div className="shift-status-confirmed mb-sm">
                        <CheckCircle size={14} /> Confirmed
                      </div>
                    ) : (
                      <div className="shift-status-pending mb-sm">
                        <AlertCircle size={14} /> Pending Change
                      </div>
                    )}
                    
                    <button 
                      className="btn btn-outline btn-sm w-full"
                      onClick={() => handleOpenModal(shift)}
                      disabled={shift.status === 'Pending Change'}
                    >
                      <RefreshCw size={14} /> Request Change
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {isModalOpen && selectedShift && (
        <div className="modal-overlay">
          <div className="modal-content shift-modal">
            <div className="modal-header">
              <h2>Request Shift Change</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="modal-body-plain">
              <form onSubmit={handleSubmitRequest}>
                <div className="form-content" style={{ padding: '20px' }}>
                  <div className="shift-summary-box mb-lg">
                    <h4 className="m-0 mb-xs">{selectedShift.date}</h4>
                    <p className="m-0 text-secondary">{selectedShift.time} • {selectedShift.role}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-md mb-sm">
                    <div className="form-group">
                      <label>Type of Request</label>
                      <select 
                        className="form-control" 
                        value={requestData.reason}
                        onChange={(e) => setRequestData({...requestData, reason: e.target.value})}
                      >
                        <option value="swap">Shift Swap</option>
                        <option value="time-off">Time Off Request</option>
                        <option value="emergency">Emergency / Sick Leave</option>
                      </select>
                    </div>

                    {requestData.reason === 'swap' && (
                      <div className="form-group animate-fade-in">
                        <label>Suggest Colleague to Swap With (Optional)</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          placeholder="e.g., John Doe"
                          value={requestData.specificPerson}
                          onChange={(e) => setRequestData({...requestData, specificPerson: e.target.value})}
                        />
                      </div>
                    )}
                  </div>

                  <div className="form-group mb-sm">
                    <label>Comments / Reason</label>
                    <textarea 
                      className="form-control" 
                      rows="2" 
                      placeholder="Provide additional details for your manager..."
                      value={requestData.comments}
                      onChange={(e) => setRequestData({...requestData, comments: e.target.value})}
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer mt-lg">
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
