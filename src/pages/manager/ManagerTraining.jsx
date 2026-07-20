import React, { useState } from 'react';
import { BookOpen, Sparkles, Brain, ArrowRight, UserPlus, X, CheckCircle, Clock } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerTraining.css';

// Mock Data
const learningPaths = [
  { id: 1, title: 'React Performance Mastery', category: 'Engineering', duration: '4 Weeks', level: 'Advanced', enrolled: 2 },
  { id: 2, title: 'Agile Leadership Foundations', category: 'Management', duration: '2 Weeks', level: 'Intermediate', enrolled: 5 },
  { id: 3, title: 'AWS Cloud Security', category: 'Engineering', duration: '3 Weeks', level: 'Intermediate', enrolled: 1 },
  { id: 4, title: 'UX Research Methods', category: 'Design', duration: '5 Weeks', level: 'Beginner', enrolled: 3 },
  { id: 5, title: 'Data Pipeline Architecture', category: 'Data', duration: '6 Weeks', level: 'Advanced', enrolled: 0 },
];

const mockEmployees = [
  { id: 101, name: 'Alice Smith', role: 'Frontend Developer' },
  { id: 102, name: 'Bob Johnson', role: 'Backend Developer' },
  { id: 103, name: 'Charlie Davis', role: 'UX Designer' },
  { id: 104, name: 'Diana Evans', role: 'Product Manager' },
  { id: 105, name: 'Ethan Foster', role: 'QA Engineer' }
];

export const ManagerTraining = () => {
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  
  // Form State
  const [selectedEmps, setSelectedEmps] = useState([]);
  const [isMandatory, setIsMandatory] = useState(false);
  const [dueDate, setDueDate] = useState('');

  const handleOpenAssign = (course) => {
    setSelectedCourse(course);
    setShowAssignModal(true);
  };

  const handleToggleEmp = (empId) => {
    if (selectedEmps.includes(empId)) {
      setSelectedEmps(selectedEmps.filter(id => id !== empId));
    } else {
      setSelectedEmps([...selectedEmps, empId]);
    }
  };

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (selectedEmps.length === 0) {
      alert("Please select at least one employee.");
      return;
    }
    
    // In a real app, this submits to the backend
    alert(`Successfully assigned "${selectedCourse.title}" to ${selectedEmps.length} employee(s).`);
    
    setShowAssignModal(false);
    setSelectedCourse(null);
    setSelectedEmps([]);
    setIsMandatory(false);
    setDueDate('');
  };

  return (
    <div className="manager-training-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <BookOpen size={28} /> Training Recommendations
        </h1>
        <p className="text-secondary mt-sm m-0">Proactively upskill your team and assign learning paths.</p>
      </div>

      {/* AI Suggestions Banner */}
      <div className="ai-suggestion-banner mb-xl">
        <div className="banner-icon">
          <Brain size={32} />
        </div>
        <div className="banner-content">
          <h3 className="m-0 text-lg flex items-center gap-xs">
            <Sparkles size={16} className="text-primary-color" /> AI Skill Gap Analysis
          </h3>
          <p className="m-0 mt-xs text-sm text-secondary">
            Upcoming <strong>Project Phoenix</strong> requires advanced knowledge of React Performance. 
            We noticed <strong>3 team members</strong> (Alice, Bob, Ethan) lack this specific competency.
          </p>
        </div>
        <div className="banner-actions">
          <button 
            className="btn btn-primary shadow-sm"
            onClick={() => handleOpenAssign(learningPaths[0])}
          >
            Assign Recommended Training
          </button>
        </div>
      </div>

      {/* Active Team Training Overview */}
      <div className="mb-xl">
        <h2 className="text-xl font-bold mb-md">Active Team Learning</h2>
        <div className="active-learning-grid">
          <div className="active-learning-card">
            <div className="flex-between mb-sm">
              <span className="font-bold">Charlie Davis</span>
              <span className="status-pill warning"><Clock size={12}/> In Progress</span>
            </div>
            <p className="m-0 text-sm text-primary-color font-medium">UX Research Methods</p>
            <div className="mt-md">
              <div className="flex-between text-xs text-secondary mb-xs">
                <span>Progress</span>
                <span>60%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '60%', backgroundColor: 'var(--color-primary)' }}></div>
              </div>
            </div>
          </div>
          
          <div className="active-learning-card">
            <div className="flex-between mb-sm">
              <span className="font-bold">Diana Evans</span>
              <span className="status-pill success"><CheckCircle size={12}/> Completed</span>
            </div>
            <p className="m-0 text-sm text-primary-color font-medium">Agile Leadership Foundations</p>
            <div className="mt-md">
              <div className="flex-between text-xs text-secondary mb-xs">
                <span>Progress</span>
                <span>100%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '100%', backgroundColor: 'var(--status-success)' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Catalog */}
      <div>
        <h2 className="text-xl font-bold mb-md">Learning Path Catalog</h2>
        <div className="catalog-grid">
          {learningPaths.map(course => (
            <Card key={course.id} className="course-card flex flex-col h-full hover-lift border">
              <CardBody className="flex flex-col flex-1 p-lg">
                <div className="flex-between mb-sm">
                  <span className="text-xs font-bold text-tertiary uppercase tracking-wider">{course.category}</span>
                  <span className={`level-badge level-${course.level.toLowerCase()}`}>{course.level}</span>
                </div>
                <h3 className="m-0 text-lg text-primary-color mb-md">{course.title}</h3>
                
                <div className="mt-auto pt-md border-t border-light flex-between text-sm">
                  <span className="text-secondary flex items-center gap-xs"><Clock size={14}/> {course.duration}</span>
                  <span className="text-secondary">{course.enrolled} Enrolled</span>
                </div>
                
                <button 
                  className="btn btn-primary w-full mt-md flex items-center justify-center gap-sm"
                  onClick={() => handleOpenAssign(course)}
                >
                  <UserPlus size={16} /> Assign Path
                </button>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      {/* Assignment Modal */}
      {showAssignModal && selectedCourse && (
        <div className="modal-overlay">
          <div className="modal-content training-modal animate-slide-up">
            <div className="modal-header flex-between mb-md border-b pb-sm">
              <h2 className="m-0 text-xl font-bold">Assign Learning Path</h2>
              <button className="icon-btn" onClick={() => setShowAssignModal(false)}><X size={24} /></button>
            </div>

            <div className="bg-surface p-md rounded mb-lg border border-primary-light">
              <span className="text-xs text-tertiary uppercase">Selected Course</span>
              <h3 className="m-0 text-md text-primary-color">{selectedCourse.title}</h3>
            </div>

            <form onSubmit={handleAssignSubmit}>
              <div className="form-group mb-lg">
                <label className="form-label font-bold text-sm mb-sm block">Select Employees (Bulk Assign)</label>
                <div className="emp-select-list">
                  {mockEmployees.map(emp => (
                    <label key={emp.id} className={`emp-select-item ${selectedEmps.includes(emp.id) ? 'selected' : ''}`}>
                      <input 
                        type="checkbox" 
                        checked={selectedEmps.includes(emp.id)}
                        onChange={() => handleToggleEmp(emp.id)}
                        className="hidden"
                      />
                      <div className="flex-between w-full">
                        <span className="font-medium">{emp.name}</span>
                        <span className="text-xs text-secondary">{emp.role}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-md mb-xl">
                <div className="form-group flex-1">
                  <label className="form-label font-bold text-sm mb-xs block">Deadline (Optional)</label>
                  <input 
                    type="date" 
                    className="form-control"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
                <div className="form-group flex-1 flex flex-col justify-end pb-xs">
                  <label className="flex items-center gap-sm cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={isMandatory}
                      onChange={(e) => setIsMandatory(e.target.checked)}
                      className="custom-checkbox"
                    />
                    <span className="font-bold text-sm">Mark as Mandatory</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-sm">
                <button type="button" className="btn btn-outline" onClick={() => setShowAssignModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary flex items-center gap-xs">
                  Confirm Assignment <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
