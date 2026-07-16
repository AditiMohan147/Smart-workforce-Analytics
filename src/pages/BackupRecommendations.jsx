import React, { useState, useMemo } from 'react';
import { Users, AlertCircle, Briefcase, Activity, CheckCircle, ChevronDown } from 'lucide-react';
import { Card, CardBody } from '../components/ui/Card';
import './BackupRecommendations.css';

const UNAVAILABLE_EMPLOYEES = [
  {
    id: 1,
    name: 'Sarah Connor',
    role: 'Lead Frontend Developer',
    reason: 'Medical Leave',
    project: 'Project Apollo UI Redesign',
    requiredSkills: ['React', 'TypeScript', 'Tailwind', 'Leadership'],
    experienceNeeded: 5
  },
  {
    id: 2,
    name: 'David Lee',
    role: 'Backend Engineer',
    reason: 'Resigned',
    project: 'Payment Gateway Integration',
    requiredSkills: ['Node.js', 'PostgreSQL', 'Stripe API'],
    experienceNeeded: 3
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Data Analyst',
    reason: 'Maternity Leave',
    project: 'Q3 Sales Forecasting',
    requiredSkills: ['Python', 'SQL', 'Tableau'],
    experienceNeeded: 2
  }
];

const ALL_CANDIDATES = [
  { id: 101, name: 'Alex Johnson', role: 'Frontend Developer', skills: ['React', 'JavaScript', 'Tailwind'], experience: 4, workload: 40 },
  { id: 102, name: 'Maria Garcia', role: 'Senior Software Engineer', skills: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Leadership'], experience: 6, workload: 85 },
  { id: 103, name: 'James Smith', role: 'Fullstack Developer', skills: ['Vue', 'Node.js', 'PostgreSQL', 'Python'], experience: 3, workload: 20 },
  { id: 104, name: 'Anita Patel', role: 'Backend Developer', skills: ['Node.js', 'Express', 'MongoDB', 'Stripe API'], experience: 4, workload: 50 },
  { id: 105, name: 'Chen Wei', role: 'Data Scientist', skills: ['Python', 'R', 'SQL', 'Tableau', 'Machine Learning'], experience: 3, workload: 30 },
  { id: 106, name: 'Sam Taylor', role: 'Junior Analyst', skills: ['Python', 'Excel'], experience: 1, workload: 10 },
  { id: 107, name: 'Chris Evans', role: 'UI Developer', skills: ['React', 'CSS', 'Figma', 'TypeScript'], experience: 5, workload: 60 }
];

// Helper to calculate match score
const calculateMatch = (candidate, requirement) => {
  // 1. Skill Match (Weight: 50%)
  const matchedSkills = requirement.requiredSkills.filter(skill => candidate.skills.includes(skill));
  const skillScore = (matchedSkills.length / requirement.requiredSkills.length) * 100;
  
  // 2. Experience Match (Weight: 30%)
  // Full points if experience >= needed, otherwise proportional
  const expScore = Math.min((candidate.experience / requirement.experienceNeeded) * 100, 100);
  
  // 3. Workload Match (Weight: 20%)
  // Lower workload is better. 0% workload = 100 score, 100% workload = 0 score
  const workloadScore = 100 - candidate.workload;

  const totalScore = Math.round((skillScore * 0.5) + (expScore * 0.3) + (workloadScore * 0.2));

  return {
    totalScore,
    skillScore: Math.round(skillScore),
    matchedSkills,
    missingSkills: requirement.requiredSkills.filter(skill => !candidate.skills.includes(skill)),
    expScore: Math.round(expScore),
    workloadScore
  };
};

export const BackupRecommendations = () => {
  const [selectedEmpId, setSelectedEmpId] = useState('');
  
  const selectedEmployee = useMemo(() => 
    UNAVAILABLE_EMPLOYEES.find(e => e.id === Number(selectedEmpId)),
    [selectedEmpId]
  );

  const recommendations = useMemo(() => {
    if (!selectedEmployee) return [];
    
    return ALL_CANDIDATES.map(candidate => {
      const matchDetails = calculateMatch(candidate, selectedEmployee);
      return { ...candidate, matchDetails };
    }).sort((a, b) => b.matchDetails.totalScore - a.matchDetails.totalScore);
  }, [selectedEmployee]);

  const getScoreColorClass = (score) => {
    if (score >= 80) return 'text-success border-success';
    if (score >= 60) return 'text-warning border-warning';
    return 'text-error border-error';
  };

  const getWorkloadColorClass = (workload) => {
    if (workload <= 30) return 'bg-green-light text-success';
    if (workload <= 70) return 'bg-orange-light text-warning';
    return 'bg-red-light text-error';
  };

  return (
    <div className="backup-recs-page animate-fade-in p-xl">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Backup Employee Recommendation</h1>
        <p className="text-secondary mt-xs">Instantly find the best replacements for unavailable team members based on skills, experience, and current workload.</p>
      </div>

      <Card className="mb-xl">
        <CardBody className="flex flex-col gap-md">
          <label className="text-sm font-semibold text-secondary">Select Unavailable Employee</label>
          <div className="relative max-w-md">
            <select 
              className="form-control w-full appearance-none pr-xl bg-surface"
              value={selectedEmpId}
              onChange={(e) => setSelectedEmpId(e.target.value)}
            >
              <option value="">-- Choose Employee --</option>
              {UNAVAILABLE_EMPLOYEES.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.reason})</option>
              ))}
            </select>
            <ChevronDown className="absolute right-md top-1/2 -translate-y-1/2 text-tertiary pointer-events-none" size={18} />
          </div>

          {selectedEmployee && (
            <div className="unavailable-details mt-sm p-md bg-gray-50 rounded-lg border flex flex-wrap gap-xl animate-fade-in">
              <div>
                <span className="block text-xs text-tertiary mb-xs">Role & Project</span>
                <strong className="block text-primary-color">{selectedEmployee.role}</strong>
                <span className="text-sm text-secondary">{selectedEmployee.project}</span>
              </div>
              <div>
                <span className="block text-xs text-tertiary mb-xs">Required Experience</span>
                <span className="text-sm font-medium">{selectedEmployee.experienceNeeded}+ Years</span>
              </div>
              <div className="flex-1">
                <span className="block text-xs text-tertiary mb-xs">Required Skills</span>
                <div className="flex flex-wrap gap-xs">
                  {selectedEmployee.requiredSkills.map(skill => (
                    <span key={skill} className="px-sm py-xs bg-white border rounded text-xs text-secondary">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardBody>
      </Card>

      {selectedEmployee && (
        <div className="recommendations-section animate-fade-in">
          <h2 className="text-lg font-semibold text-primary-color mb-md flex items-center gap-sm">
            <Users size={20} className="text-primary" /> Recommended Backups
          </h2>
          
          <div className="recs-grid">
            {recommendations.map((candidate, idx) => {
              const { matchDetails } = candidate;
              return (
                <Card key={candidate.id} className="rec-card hover-lift relative overflow-hidden">
                  {idx === 0 && <div className="absolute top-0 right-0 bg-primary text-white text-xs px-md py-xs rounded-bl-lg font-bold">Top Match</div>}
                  <CardBody className="flex flex-col h-full p-lg">
                    
                    <div className="flex items-start justify-between mb-md">
                      <div className="flex items-center gap-sm">
                        <div className="w-12 h-12 rounded-full bg-brown-light text-primary flex items-center justify-center font-bold text-lg">
                          {candidate.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <h3 className="m-0 text-md font-semibold text-primary-color">{candidate.name}</h3>
                          <p className="m-0 text-sm text-tertiary">{candidate.role}</p>
                        </div>
                      </div>
                      <div className={`score-circle ${getScoreColorClass(matchDetails.totalScore)}`}>
                        <span className="text-xl font-bold">{matchDetails.totalScore}</span>
                        <span className="text-xs opacity-80">%</span>
                      </div>
                    </div>

                    <div className="stats-grid grid grid-cols-2 gap-md mb-md border-y py-md">
                      <div>
                        <span className="block text-xs text-tertiary mb-xs flex items-center gap-xs"><Briefcase size={12}/> Experience</span>
                        <span className="text-sm font-semibold">{candidate.experience} Years</span>
                        <span className="text-xs text-tertiary block">({matchDetails.expScore}% Match)</span>
                      </div>
                      <div>
                        <span className="block text-xs text-tertiary mb-xs flex items-center gap-xs"><Activity size={12}/> Workload</span>
                        <span className={`inline-block px-sm py-xs rounded text-xs font-semibold ${getWorkloadColorClass(candidate.workload)}`}>
                          {candidate.workload}% Utilized
                        </span>
                      </div>
                    </div>

                    <div className="skills-match-section flex-1 mb-md">
                      <span className="block text-xs text-tertiary mb-sm">Skill Match ({matchDetails.skillScore}%)</span>
                      <div className="flex flex-wrap gap-xs">
                        {matchDetails.matchedSkills.map(s => (
                          <span key={s} className="px-xs py-1 bg-green-light border border-success text-success text-xs rounded flex items-center gap-1">
                            <CheckCircle size={10} /> {s}
                          </span>
                        ))}
                        {matchDetails.missingSkills.map(s => (
                          <span key={s} className="px-xs py-1 bg-gray-100 border text-tertiary text-xs rounded flex items-center gap-1">
                            <AlertCircle size={10} /> {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button className="btn btn-primary w-full mt-auto" onClick={() => alert(`Assigned ${candidate.name} as backup!`)}>
                      Assign as Backup
                    </button>
                  </CardBody>
                </Card>
              )
            })}
          </div>
        </div>
      )}
      
      {!selectedEmployee && (
        <div className="text-center py-2xl text-tertiary">
          <Users size={64} className="mx-auto mb-md opacity-20" />
          <p className="text-lg">Select an unavailable employee to view recommendation candidates.</p>
        </div>
      )}
    </div>
  );
};
