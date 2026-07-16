import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Timeline, TimelineItem } from '../components/ui/Timeline';
import { Layers, Rocket, Briefcase, Award, TrendingUp, Filter } from 'lucide-react';
import './TimelinePage.css';

const TIMELINE_EVENTS = [
  {
    id: 1,
    type: 'promotion',
    title: 'Promoted to Senior Software Engineer',
    date: 'January 2026',
    description: 'Recognized for technical leadership and successful delivery of the new analytics platform.',
    icon: <Rocket size={16} />
  },
  {
    id: 2,
    type: 'award',
    title: 'Employee of the Month',
    date: 'December 2025',
    description: 'Awarded for outstanding contribution to the Q4 release.',
    icon: <Award size={16} />
  },
  {
    id: 3,
    type: 'project',
    title: 'Launched Project Apollo',
    date: 'November 2025',
    description: 'Successfully migrated the core billing service to the new microservices architecture.',
    icon: <Briefcase size={16} />
  },
  {
    id: 4,
    type: 'certification',
    title: 'AWS Certified Solutions Architect',
    date: 'August 2025',
    description: 'Completed the associate level certification with a score of 920.',
    icon: <Award size={16} />
  },
  {
    id: 5,
    type: 'training',
    title: 'Completed: Agile Project Management',
    date: 'August 2025',
    description: 'Finished the 4-hour internal training course on Agile methodologies.',
    icon: <TrendingUp size={16} />
  },
  {
    id: 6,
    type: 'promotion',
    title: 'Joined as Software Engineer II',
    date: 'March 2024',
    description: 'Started journey at Smart Workforce in the core platform team.',
    icon: <Rocket size={16} />,
    isLast: true
  }
];

const FILTER_TYPES = [
  { id: 'all', label: 'All Events', icon: <Layers size={14} /> },
  { id: 'promotion', label: 'Promotions', icon: <Rocket size={14} /> },
  { id: 'project', label: 'Projects', icon: <Briefcase size={14} /> },
  { id: 'certification', label: 'Certifications', icon: <Award size={14} /> },
  { id: 'award', label: 'Awards', icon: <Award size={14} /> },
  { id: 'training', label: 'Training', icon: <TrendingUp size={14} /> },
];

export const TimelinePage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredEvents = TIMELINE_EVENTS.filter(
    event => activeFilter === 'all' || event.type === activeFilter
  );

  return (
    <div className="timeline-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Career Journey</h1>
        <p className="text-secondary mt-sm">A complete timeline of your promotions, projects, and achievements.</p>
      </div>

      <div className="timeline-container">
        <Card>
          <CardHeader title="Timeline Events" icon={<Filter size={18} />} />
          <CardBody>
            <div className="timeline-filters mb-xl">
              {FILTER_TYPES.map(filter => (
                <button
                  key={filter.id}
                  className={`timeline-filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.icon} {filter.label}
                </button>
              ))}
            </div>

            <div className="career-timeline-wrapper">
              {filteredEvents.length > 0 ? (
                <Timeline>
                  {filteredEvents.map((event, index) => (
                    <TimelineItem
                      key={event.id}
                      title={event.title}
                      date={event.date}
                      description={event.description}
                      icon={<span className={`timeline-icon-type type-${event.type}`}>{event.icon}</span>}
                      isLast={index === filteredEvents.length - 1 || event.isLast}
                    />
                  ))}
                </Timeline>
              ) : (
                <div className="empty-timeline text-center py-xl text-secondary">
                  <Filter size={48} className="mb-md opacity-50" />
                  <h3>No events found</h3>
                  <p>There are no events matching the "{activeFilter}" category.</p>
                </div>
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
