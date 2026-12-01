import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { SkillInventory } from './pages/SkillInventory';
import { EmployeeAvailability } from './pages/EmployeeAvailability';
import { Opportunities } from './pages/Opportunities';
import { BackupRecommendations } from './pages/BackupRecommendations';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { RoleSelection } from './pages/RoleSelection';
import { AssetManagement } from './pages/AssetManagement';
import { Certifications } from './pages/Certifications';
import { Training } from './pages/Training';
import { Recognition } from './pages/Recognition';
import { KnowledgeSharing } from './pages/KnowledgeSharing';
import { MoodCheck } from './pages/MoodCheck';
import { ShiftSchedule } from './pages/ShiftSchedule';
import { TimelinePage } from './pages/TimelinePage';
import { SeatInformation } from './pages/SeatInformation';
import { IdeasPortal } from './pages/IdeasPortal';
import { VisitorManagement } from './pages/VisitorManagement';
import { X, Bell } from 'lucide-react';

import { ManagerDashboard } from './pages/manager/ManagerDashboard';
import { EmployeeManagement } from './pages/manager/EmployeeManagement';
import { ManagerSkillInventory } from './pages/manager/ManagerSkillInventory';
import { ManagerOpportunities } from './pages/manager/ManagerOpportunities';
import { ManagerAssetManagement } from './pages/manager/ManagerAssetManagement';
import { ManagerCertifications } from './pages/manager/ManagerCertifications';
import { ManagerTraining } from './pages/manager/ManagerTraining';
import { ManagerRecognition } from './pages/manager/ManagerRecognition';
import { ManagerMood } from './pages/manager/ManagerMood';
import { ManagerShift } from './pages/manager/ManagerShift';
import { ManagerSeats } from './pages/manager/ManagerSeats';
import { ManagerIdeas } from './pages/manager/ManagerIdeas';
import { ManagerVisitors } from './pages/manager/ManagerVisitors';
import { ManagerAnalytics } from './pages/manager/ManagerAnalytics';
import { ManagerKnowledge } from './pages/manager/ManagerKnowledge';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('userRole');
  });
  const [globalAlert, setGlobalAlert] = useState(null);

  useEffect(() => {
    const originalAlert = window.alert;
    window.alert = (message) => {
      setGlobalAlert(message);
      setTimeout(() => {
        setGlobalAlert((current) => current === message ? null : current);
      }, 4000);
    };
    
    const handleStorage = () => {
      setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
      setUserRole(localStorage.getItem('userRole'));
    };
    window.addEventListener('storage', handleStorage);
    
    return () => {
      window.alert = originalAlert;
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleLogin = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
  };

  return (
    <>
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/role-selection" element={<RoleSelection onLogin={handleLogin} />} />

        {/* Protected Routes */}
        <Route path="/" element={isAuthenticated ? <MainLayout userRole={userRole} /> : <Navigate to="/login" replace />}>
          <Route index element={<Navigate to={userRole === 'Manager' ? "/manager/dashboard" : "/dashboard"} replace />} />
          
          {/* Employee Routes */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="skills" element={<SkillInventory />} />
          <Route path="availability" element={<EmployeeAvailability />} />
          <Route path="opportunities" element={<Opportunities />} />
          <Route path="backup-recs" element={<BackupRecommendations />} />
          <Route path="assets" element={<AssetManagement />} />
          <Route path="certs" element={<Certifications />} />
          <Route path="training" element={<Training />} />
          <Route path="recognition" element={<Recognition />} />
          <Route path="knowledge" element={<KnowledgeSharing />} />
          <Route path="mood" element={<MoodCheck />} />
          <Route path="schedule" element={<ShiftSchedule />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="seats" element={<SeatInformation />} />
          <Route path="ideas" element={<IdeasPortal />} />
          <Route path="visitors" element={<VisitorManagement />} />
          
          {/* Manager Routes */}
          <Route path="manager">
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<ManagerDashboard />} />
            <Route path="employees" element={<EmployeeManagement />} />
            <Route path="employees/:id" element={<Profile />} />
            <Route path="skills" element={<ManagerSkillInventory />} />
            <Route path="availability" element={<EmployeeAvailability />} />
            <Route path="opportunities" element={<ManagerOpportunities />} />
            <Route path="backup-recs" element={<BackupRecommendations />} />
            <Route path="assets" element={<ManagerAssetManagement />} />
            <Route path="certs" element={<ManagerCertifications />} />
            <Route path="training" element={<ManagerTraining />} />
            <Route path="recognition" element={<ManagerRecognition />} />
            <Route path="knowledge" element={<ManagerKnowledge />} />
            <Route path="mood" element={<ManagerMood />} />
            <Route path="schedule" element={<ManagerShift />} />
            <Route path="seats" element={<ManagerSeats />} />
            <Route path="ideas" element={<ManagerIdeas />} />
            <Route path="visitors" element={<ManagerVisitors />} />
            <Route path="analytics" element={<ManagerAnalytics />} />
            {/* Future manager routes go here */}
            <Route path="*" element={<div className="p-xl text-center"><h2 className="text-xl">Manager Page Under Construction</h2></div>} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<div className="p-xl text-center"><h2 className="text-xl">Page Under Construction</h2></div>} />
        </Route>
      </Routes>
    </Router>
    {globalAlert && (
      <div className="global-alert-toast animate-slide-up flex items-start gap-md">
         <div className="icon mt-xs"><Bell size={18} className="text-primary-color" /></div>
         <div className="message flex-1 whitespace-pre-wrap text-sm font-medium">{globalAlert}</div>
         <button className="icon-btn text-tertiary" onClick={() => setGlobalAlert(null)}><X size={16} /></button>
      </div>
    )}
    </>
  );
}

export default App;
