import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Timeline, TimelineItem } from '../components/ui/Timeline';
import { BookOpen, CheckCircle, Clock, PlayCircle, Award, Target, Star, ChevronRight } from 'lucide-react';
import './Training.css';

const RECOMMENDED_COURSES = [
  {
    id: 1,
    title: 'Advanced React Patterns',
    provider: 'Frontend Masters',
    duration: '4h 30m',
    level: 'Advanced',
    match: '98%',
    imageColor: 'primary'
  },
  {
    id: 2,
    title: 'Engineering Leadership 101',
    provider: 'Coursera',
    duration: '12h',
    level: 'Intermediate',
    match: '92%',
    imageColor: 'secondary'
  },
  {
    id: 3,
    title: 'Cloud Architecture with AWS',
    provider: 'A Cloud Guru',
    duration: '8h 15m',
    level: 'Advanced',
    match: '85%',
    imageColor: 'warning'
  }
];

const COMPLETED_COURSES = [
  {
    id: 101,
    title: 'React Fundamentals',
    completedDate: 'Oct 12, 2025',
    duration: '6h',
    certificateUrl: '#'
  },
  {
    id: 102,
    title: 'Agile Project Management',
    completedDate: 'Aug 05, 2025',
    duration: '4h',
    certificateUrl: '#'
  },
  {
    id: 103,
    title: 'Introduction to GraphQL',
    completedDate: 'Jun 22, 2024',
    duration: '3h 45m',
    certificateUrl: '#'
  }
];

const ROADMAP_STEPS = [
  {
    id: 1,
    title: 'Current Role: Senior Software Engineer',
    date: 'Present',
    description: 'Mastering core technologies and leading small feature teams.',
    icon: <Star size={16} />
  },
  {
    id: 2,
    title: 'System Design & Architecture',
    date: 'Q3 2026',
    description: 'Complete recommended courses on AWS Architecture and distributed systems.',
    icon: <Target size={16} />
  },
  {
    id: 3,
    title: 'People Management Training',
    date: 'Q4 2026',
    description: 'Enroll in internal leadership workshops and mentorship program.',
    icon: <Target size={16} />
  },
  {
    id: 4,
    title: 'Goal: Engineering Manager',
    date: '2027',
    description: 'Ready for transition to management role.',
    icon: <Award size={16} />,
    isLast: true
  }
];

export const Training = () => {
  const [activeTab, setActiveTab] = useState('recommended');

  const handleEnroll = (title) => {
    alert(`Successfully enrolled in "${title}"!`);
  };

  const handleViewCert = (title) => {
    alert(`Viewing certificate for "${title}"...`);
  };

  return (
    <div className="training-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Training & Development</h1>
        <p className="text-secondary mt-sm">Discover recommended courses, track your learning progress, and follow your career roadmap.</p>
      </div>

      <div className="training-tabs mb-lg">
        <button 
          className={`training-tab-btn ${activeTab === 'recommended' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommended')}
        >
          <BookOpen size={18} /> Recommended Courses
        </button>
        <button 
          className={`training-tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          <CheckCircle size={18} /> Completed Training
        </button>
        <button 
          className={`training-tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => setActiveTab('roadmap')}
        >
          <Target size={18} /> Learning Roadmap
        </button>
      </div>

      <div className="training-content">
        {activeTab === 'recommended' && (
          <div className="tab-pane-content animate-fade-in">
            <div className="course-grid">
              {RECOMMENDED_COURSES.map(course => (
                <div key={course.id} className="course-card">
                  <div className={`course-img-placeholder bg-${course.imageColor}-light text-${course.imageColor}`}>
                    <PlayCircle size={48} />
                    <span className="match-badge">{course.match} Match</span>
                  </div>
                  <div className="course-details">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-provider">{course.provider}</p>
                    <div className="course-meta">
                      <span><Clock size={14} /> {course.duration}</span>
                      <span className="level-badge">{course.level}</span>
                    </div>
                    <button className="btn btn-primary w-full mt-md" onClick={() => handleEnroll(course.title)}>
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="tab-pane-content animate-fade-in">
            <Card>
              <CardBody className="p-0">
                <div className="completed-list">
                  {COMPLETED_COURSES.map(course => (
                    <div key={course.id} className="completed-item">
                      <div className="completed-icon">
                        <CheckCircle size={24} className="text-success" />
                      </div>
                      <div className="completed-info">
                        <h4>{course.title}</h4>
                        <p className="text-secondary text-sm">Completed on {course.completedDate} • {course.duration}</p>
                      </div>
                      <div className="completed-action">
                        <button className="btn btn-outline" onClick={() => handleViewCert(course.title)}>
                          <Award size={16} /> View Certificate
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'roadmap' && (
          <div className="tab-pane-content animate-fade-in">
            <Card className="roadmap-card">
              <CardHeader title="Career Progression Roadmap" subtitle="Your personalized path to Engineering Manager" />
              <CardBody>
                <div className="roadmap-timeline-wrapper">
                  <Timeline>
                    {ROADMAP_STEPS.map(step => (
                      <TimelineItem 
                        key={step.id}
                        title={step.title}
                        date={step.date}
                        description={step.description}
                        icon={step.icon}
                        isLast={step.isLast}
                      />
                    ))}
                  </Timeline>
                </div>
              </CardBody>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
