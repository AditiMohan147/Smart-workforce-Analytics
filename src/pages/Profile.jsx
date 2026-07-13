import React from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Timeline, TimelineItem } from '../components/ui/Timeline';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Star } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import './Profile.css';

const skillData = [
  { subject: 'React', A: 90, fullMark: 100 },
  { subject: 'Node.js', A: 80, fullMark: 100 },
  { subject: 'Database', A: 75, fullMark: 100 },
  { subject: 'UI/UX', A: 65, fullMark: 100 },
  { subject: 'Cloud', A: 70, fullMark: 100 },
  { subject: 'Leadership', A: 85, fullMark: 100 },
];

export const Profile = () => {
  return (
    <div className="profile-page animate-fade-in">
      <div className="profile-header glass-panel">
        <div className="profile-banner"></div>
        <div className="profile-info-container">
          <div className="profile-avatar-large">JD</div>
          <div className="profile-titles">
            <h1 className="profile-name">John Doe</h1>
            <p className="profile-role">Senior Software Engineer</p>
            <div className="profile-status">
              <span className="status-dot"></span> Available
            </div>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-column-left">
          <Card>
            <CardHeader title="About" />
            <CardBody className="about-content">
              <p className="about-bio text-secondary">
                Passionate software engineer with over 5 years of experience building scalable web applications. 
                Strong advocate for clean code and mentorship.
              </p>
              
              <div className="contact-info">
                <div className="contact-item">
                  <Mail size={16} className="text-tertiary" />
                  <span>john.doe@worksphere.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={16} className="text-tertiary" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <MapPin size={16} className="text-tertiary" />
                  <span>San Francisco, CA (Hybrid)</span>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Skill Radar" subtitle="Technical & Soft Skills" />
            <CardBody>
              <div className="radar-chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                    <PolarGrid stroke="#e0e0e0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#525252', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="John Doe"
                      dataKey="A"
                      stroke="var(--color-primary)"
                      fill="var(--color-primary)"
                      fillOpacity={0.4}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">Agile</span>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="profile-column-right">
          <Card>
            <CardHeader title="Professional Timeline" />
            <CardBody>
              <Timeline>
                <TimelineItem 
                  title="Promoted to Senior Software Engineer"
                  date="Jan 2026"
                  description="Leading the core platform team, responsible for architecture and team mentoring."
                  icon={<Star size={16} />}
                />
                <TimelineItem 
                  title="AWS Certified Solutions Architect"
                  date="Oct 2025"
                  description="Completed the certification with a score of 910/1000."
                  icon={<Award size={16} />}
                />
                <TimelineItem 
                  title="Software Engineer II"
                  date="Mar 2024"
                  description="Developed the new internal dashboard, improving efficiency by 30%."
                  icon={<Briefcase size={16} />}
                />
                <TimelineItem 
                  title="Joined WorkSphere"
                  date="Jun 2022"
                  description="Started as a Junior Developer working on front-end components."
                  icon={<Briefcase size={16} />}
                  isLast={true}
                />
              </Timeline>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Education & Goals" />
            <CardBody>
              <div className="education-item flex items-start gap-md mb-lg">
                <div className="icon-wrapper-sm bg-blue-light">
                  <GraduationCap size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="m-0 text-primary-color font-medium">B.S. Computer Science</h4>
                  <p className="text-sm text-secondary m-0">University of California, Berkeley</p>
                  <p className="text-xs text-tertiary mt-xs">2018 - 2022</p>
                </div>
              </div>
              
              <div className="goals-section mt-md pt-md border-t">
                <h4 className="text-md mb-sm">Current Career Goal</h4>
                <div className="goal-card">
                  <div className="goal-header flex justify-between items-center">
                    <span className="font-medium">Engineering Manager</span>
                    <span className="text-xs bg-orange-light text-warning px-sm py-xs rounded">In Progress</span>
                  </div>
                  <div className="progress-bar-container mt-sm">
                    <div className="progress-bar-fill" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-xs text-secondary mt-sm">Missing skill: Advanced People Management</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
