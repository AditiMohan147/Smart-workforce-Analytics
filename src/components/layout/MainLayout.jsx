import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import './MainLayout.css';

export const MainLayout = ({ userRole }) => {
  return (
    <div className="main-layout">
      <Sidebar userRole={userRole} />
      <div className="main-content-wrapper">
        <Navbar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
