import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Users, Plus, X, Edit2, Trash2, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerShift.css';

const MOCK_EMPLOYEES = [
  { id: 1, name: 'Alice Smith', role: 'Frontend Dev' },
  { id: 2, name: 'Bob Johnson', role: 'Backend Dev' },
  { id: 3, name: 'Charlie Davis', role: 'UX Designer' },
  { id: 4, name: 'Diana Evans', role: 'Product Manager' }
];

const SHIFT_TYPES = {
  MORNING: { id: 'morning', label: 'Morning', hours: '09:00 - 17:00', type: 'primary' },
  EVENING: { id: 'evening', label: 'Evening', hours: '17:00 - 01:00', type: 'warning' },
  NIGHT: { id: 'night', label: 'Night', hours: '01:00 - 09:00', type: 'danger' },
  CUSTOM: { id: 'custom', label: 'Custom', hours: 'Custom Hours', type: 'secondary' }
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const INITIAL_SCHEDULE = {
  1: { 'Mon': 'morning', 'Tue': 'morning', 'Wed': 'morning', 'Thu': 'morning', 'Fri': 'morning' },
  2: { 'Mon': 'evening', 'Tue': 'evening', 'Wed': 'evening', 'Sat': 'morning', 'Sun': 'morning' },
  3: { 'Wed': 'morning', 'Thu': 'morning', 'Fri': 'morning' },
  4: { 'Mon': 'morning', 'Tue': 'morning', 'Wed': 'morning', 'Thu': 'morning', 'Fri': 'morning' }
};

export const ManagerShift = () => {
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [activeModal, setActiveModal] = useState(null); // 'create' or 'modify'
  
  // Modal State
  const [selectedEmp, setSelectedEmp] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedShiftType, setSelectedShiftType] = useState('morning');

  const openCreateModal = (empId = '', day = '') => {
    setSelectedEmp(empId);
    setSelectedDay(day);
    setSelectedShiftType('morning');
    setActiveModal('create');
  };

  const openModifyModal = (empId, day) => {
    setSelectedEmp(empId);
    setSelectedDay(day);
    setSelectedShiftType(schedule[empId][day]);
    setActiveModal('modify');
  };

  const handleSaveShift = (e) => {
    e.preventDefault();
    if (!selectedEmp || !selectedDay) return;

    setSchedule({
      ...schedule,
      [selectedEmp]: {
        ...(schedule[selectedEmp] || {}),
        [selectedDay]: selectedShiftType
      }
    });
    
    setActiveModal(null);
  };

  const handleDeleteShift = () => {
    const updatedEmpSchedule = { ...schedule[selectedEmp] };
    delete updatedEmpSchedule[selectedDay];
    
    setSchedule({
      ...schedule,
      [selectedEmp]: updatedEmpSchedule
    });
    
    setActiveModal(null);
  };

  return (
    <div className="manager-shift-page fade-in">
      <div className="page-header mb-xl flex-between">
        <div>
          <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
            <CalendarIcon size={28} /> Shift Planner
          </h1>
          <p className="text-secondary mt-sm m-0">Organize team coverage and assign working hours.</p>
        </div>
        <button className="btn btn-primary flex items-center gap-xs" onClick={() => openCreateModal()}>
          <Plus size={18} /> Assign Shift
        </button>
      </div>

      <Card>
        <CardHeader 
          title="Weekly Schedule Overview" 
          action={<span className="text-sm font-normal text-secondary">Current Week (Mon - Sun)</span>}
        />
        <CardBody className="p-0">
          <div className="shift-grid-container">
            <table className="shift-grid">
              <thead>
                <tr>
                  <th className="team-col">Team Member</th>
                  {DAYS.map(day => (
                    <th key={day} className="day-col">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MOCK_EMPLOYEES.map(emp => (
                  <tr key={emp.id}>
                    <td className="team-col-cell">
                      <div className="font-bold text-primary-color">{emp.name}</div>
                      <div className="text-xs text-secondary">{emp.role}</div>
                    </td>
                    {DAYS.map(day => {
                      const shiftId = schedule[emp.id]?.[day];
                      const shift = shiftId ? SHIFT_TYPES[shiftId.toUpperCase()] : null;
                      
                      return (
                        <td 
                          key={day} 
                          className="shift-cell"
                          onClick={() => shift ? openModifyModal(emp.id, day) : openCreateModal(emp.id, day)}
                        >
                          {shift ? (
                            <div className={`shift-block ${shift.type}`}>
                              <span className="shift-title">{shift.label}</span>
                              <span className="shift-time">{shift.hours}</span>
                            </div>
                          ) : (
                            <div className="shift-empty-state">
                              <Plus size={16} className="add-icon" />
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Unified Assign/Modify Modal */}
      {activeModal && (
        <div className="modal-overlay">
          <div className="modal-content shift-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg border-b pb-md">
              <h2 className="m-0 text-xl font-bold">
                {activeModal === 'create' ? 'Assign Shift' : 'Modify Shift'}
              </h2>
              <button className="icon-btn" onClick={() => setActiveModal(null)}><X size={24} /></button>
            </div>

            <form onSubmit={handleSaveShift}>
              <div className="flex gap-md mb-md">
                <div className="form-group flex-1">
                  <label className="form-label font-bold text-sm mb-xs block">Employee</label>
                  <select 
                    className="form-control"
                    value={selectedEmp}
                    onChange={(e) => setSelectedEmp(e.target.value)}
                    required
                  >
                    <option value="">Select Employee</option>
                    {MOCK_EMPLOYEES.map(e => (
                      <option key={e.id} value={e.id}>{e.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group flex-1">
                  <label className="form-label font-bold text-sm mb-xs block">Day</label>
                  <select 
                    className="form-control"
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value)}
                    required
                  >
                    <option value="">Select Day</option>
                    {DAYS.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group mb-xl">
                <label className="form-label font-bold text-sm mb-sm block">Shift Type</label>
                <div className="shift-type-selector">
                  {Object.values(SHIFT_TYPES).map(type => (
                    <label 
                      key={type.id} 
                      className={`shift-type-option ${selectedShiftType === type.id ? `selected ${type.type}` : ''}`}
                    >
                      <input 
                        type="radio"
                        name="shiftType"
                        value={type.id}
                        checked={selectedShiftType === type.id}
                        onChange={(e) => setSelectedShiftType(e.target.value)}
                        className="hidden"
                      />
                      <span className="font-bold">{type.label}</span>
                      <span className="text-xs opacity-80">{type.hours}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-xl border-t pt-md">
                {activeModal === 'modify' ? (
                  <button type="button" className="btn btn-outline text-danger border-danger" onClick={handleDeleteShift}>
                    <Trash2 size={16} className="mr-xs" /> Delete Shift
                  </button>
                ) : <div></div>}
                
                <div className="flex gap-sm">
                  <button type="button" className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Shift</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
