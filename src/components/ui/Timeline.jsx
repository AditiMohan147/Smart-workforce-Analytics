import React from 'react';
import './Timeline.css';

export const TimelineItem = ({ title, date, description, icon, isLast }) => (
  <div className="timeline-item">
    <div className="timeline-line-container">
      <div className="timeline-icon">
        {icon}
      </div>
      {!isLast && <div className="timeline-line"></div>}
    </div>
    <div className="timeline-content">
      <h4 className="timeline-title">{title}</h4>
      <p className="timeline-date">{date}</p>
      {description && <p className="timeline-description">{description}</p>}
    </div>
  </div>
);

export const Timeline = ({ children, className = '' }) => (
  <div className={`timeline ${className}`}>
    {children}
  </div>
);
