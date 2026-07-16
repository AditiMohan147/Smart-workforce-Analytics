import React, { useState } from 'react';
import { Map, Users, CalendarDays, X, Check, MonitorSmartphone, Plus } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerSeats.css';

// Mock Data
const MOCK_EMPLOYEES = [
  { id: 101, name: 'Alice Smith', role: 'Frontend Dev' },
  { id: 102, name: 'Bob Johnson', role: 'Backend Dev' },
  { id: 103, name: 'Charlie Davis', role: 'UX Designer' },
  { id: 104, name: 'Diana Evans', role: 'Product Manager' }
];

const INITIAL_DESKS = Array.from({ length: 24 }, (_, i) => ({
  id: `D-${i + 1}`,
  pod: i < 8 ? 'Engineering' : i < 16 ? 'Design' : 'Product',
  status: 'available', // available, assigned, reserved
  assignee: null,
  reservationDate: null
}));

// Pre-assign some desks
INITIAL_DESKS[0].status = 'assigned';
INITIAL_DESKS[0].assignee = 'Alice Smith';

INITIAL_DESKS[4].status = 'assigned';
INITIAL_DESKS[4].assignee = 'Bob Johnson';

INITIAL_DESKS[12].status = 'reserved';
INITIAL_DESKS[12].assignee = 'Charlie Davis';
INITIAL_DESKS[12].reservationDate = '2026-07-20';

export const ManagerSeats = () => {
  const [desks, setDesks] = useState(INITIAL_DESKS);
  const [selectedDesk, setSelectedDesk] = useState(null);
  
  // Modal State
  const [actionType, setActionType] = useState('assign'); // 'assign' or 'reserve'
  const [selectedEmp, setSelectedEmp] = useState('');
  const [reserveDate, setReserveDate] = useState('');

  const handleDeskClick = (desk) => {
    setSelectedDesk(desk);
    setSelectedEmp('');
    setReserveDate('');
    setActionType('assign');
  };

  const handleSaveAssignment = (e) => {
    e.preventDefault();
    if (!selectedEmp) return;

    const empName = MOCK_EMPLOYEES.find(e => e.id === Number(selectedEmp)).name;

    // Optional logic to clear previous assignment for this employee
    const newDesks = desks.map(d => {
      // Clear their old desk if assigning permanently
      if (actionType === 'assign' && d.assignee === empName) {
        return { ...d, status: 'available', assignee: null, reservationDate: null };
      }
      
      // Update the target desk
      if (d.id === selectedDesk.id) {
        if (actionType === 'assign') {
          return { ...d, status: 'assigned', assignee: empName, reservationDate: null };
        } else {
          return { ...d, status: 'reserved', assignee: empName, reservationDate: reserveDate };
        }
      }
      return d;
    });

    setDesks(newDesks);
    setSelectedDesk(null);
  };

  const handleUnassign = () => {
    setDesks(desks.map(d => 
      d.id === selectedDesk.id ? { ...d, status: 'available', assignee: null, reservationDate: null } : d
    ));
    setSelectedDesk(null);
  };

  const groupedDesks = desks.reduce((acc, desk) => {
    if (!acc[desk.pod]) acc[desk.pod] = [];
    acc[desk.pod].push(desk);
    return acc;
  }, {});

  const getStatusColor = (status) => {
    if (status === 'available') return 'var(--status-success)';
    if (status === 'assigned') return 'var(--color-primary)';
    if (status === 'reserved') return 'var(--status-warning)';
    return 'var(--text-secondary)';
  };

  return (
    <div className="manager-seats-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <Map size={28} /> Office Seat Management
        </h1>
        <p className="text-secondary mt-sm m-0">Assign permanent desks or reserve seats for visiting team members.</p>
      </div>

      {/* Legend */}
      <div className="seat-legend mb-lg flex gap-lg">
        <div className="flex items-center gap-xs text-sm font-bold">
          <span className="legend-dot bg-success"></span> Available
        </div>
        <div className="flex items-center gap-xs text-sm font-bold">
          <span className="legend-dot" style={{ backgroundColor: 'var(--color-primary)' }}></span> Assigned (Permanent)
        </div>
        <div className="flex items-center gap-xs text-sm font-bold">
          <span className="legend-dot bg-warning"></span> Reserved (Hot-Desk)
        </div>
      </div>

      {/* Floorplan */}
      <div className="floorplan-container mb-xl">
        {Object.entries(groupedDesks).map(([podName, podDesks]) => (
          <Card key={podName} className="pod-card mb-lg">
            <CardHeader title={`${podName} Pod`} />
            <CardBody>
              <div className="desk-grid">
                {podDesks.map(desk => (
                  <div 
                    key={desk.id} 
                    className={`desk-item ${desk.status}`}
                    onClick={() => handleDeskClick(desk)}
                  >
                    <div className="desk-icon" style={{ color: getStatusColor(desk.status) }}>
                      <MonitorSmartphone size={24} />
                    </div>
                    <span className="desk-id">{desk.id}</span>
                    
                    {desk.status !== 'available' && (
                      <div className="desk-assignee-tooltip">
                        <strong>{desk.assignee}</strong>
                        {desk.status === 'reserved' && <div>Res: {desk.reservationDate}</div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Management Modal */}
      {selectedDesk && (
        <div className="modal-overlay">
          <div className="modal-content seat-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg border-b pb-md">
              <h2 className="m-0 text-xl font-bold flex items-center gap-sm">
                Manage Desk {selectedDesk.id}
              </h2>
              <button className="icon-btn" onClick={() => setSelectedDesk(null)}><X size={24} /></button>
            </div>

            {selectedDesk.status !== 'available' ? (
              <div className="occupied-state p-md text-center">
                <div className="mb-md">
                  <span className="block text-sm text-secondary uppercase tracking-wide mb-xs">
                    Current Status: <strong style={{ color: getStatusColor(selectedDesk.status) }}>{selectedDesk.status}</strong>
                  </span>
                  <h3 className="text-xl text-primary-color m-0">{selectedDesk.assignee}</h3>
                  {selectedDesk.status === 'reserved' && (
                    <p className="text-sm text-warning font-medium mt-xs">Reserved for: {selectedDesk.reservationDate}</p>
                  )}
                </div>
                
                <button className="btn btn-outline text-danger border-danger w-full mt-md" onClick={handleUnassign}>
                  Unassign Desk
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveAssignment}>
                {/* Action Toggle */}
                <div className="action-toggle flex gap-sm mb-lg bg-main p-xs rounded">
                  <button 
                    type="button" 
                    className={`flex-1 py-sm rounded font-bold text-sm ${actionType === 'assign' ? 'bg-primary text-white' : 'text-secondary'}`}
                    onClick={() => setActionType('assign')}
                  >
                    <Users size={16} className="inline mr-xs" /> Assign Permanent
                  </button>
                  <button 
                    type="button" 
                    className={`flex-1 py-sm rounded font-bold text-sm ${actionType === 'reserve' ? 'bg-warning text-white' : 'text-secondary'}`}
                    onClick={() => setActionType('reserve')}
                  >
                    <CalendarDays size={16} className="inline mr-xs" /> Reserve Seat
                  </button>
                </div>

                <div className="form-group mb-lg">
                  <label className="form-label font-bold text-sm mb-xs block">Select Employee</label>
                  <select 
                    className="form-control"
                    value={selectedEmp}
                    onChange={(e) => setSelectedEmp(e.target.value)}
                    required
                  >
                    <option value="">Select a team member...</option>
                    {MOCK_EMPLOYEES.map(e => (
                      <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
                    ))}
                  </select>
                </div>

                {actionType === 'reserve' && (
                  <div className="form-group mb-xl">
                    <label className="form-label font-bold text-sm mb-xs block">Reservation Date</label>
                    <input 
                      type="date" 
                      className="form-control"
                      value={reserveDate}
                      onChange={(e) => setReserveDate(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="flex justify-end gap-sm mt-xl pt-md border-t">
                  <button type="button" className="btn btn-outline" onClick={() => setSelectedDesk(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary flex items-center gap-xs">
                    <Check size={16} /> Confirm {actionType === 'assign' ? 'Assignment' : 'Reservation'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
