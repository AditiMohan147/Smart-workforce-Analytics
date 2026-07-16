import React, { useState, useMemo } from 'react';
import { Search, Filter, Check, X, Award, Layers, BarChart2, Plus, Users, ChevronRight } from 'lucide-react';
import './ManagerSkillInventory.css';

// Mock Data
const mockTalentPool = [
  { 
    id: 1, name: 'Alice Smith', role: 'Frontend Developer', avatar: 'AS',
    skills: [
      { name: 'React', level: 90, exp: '4 years' },
      { name: 'JavaScript', level: 95, exp: '5 years' },
      { name: 'CSS', level: 85, exp: '4 years' },
      { name: 'TypeScript', level: 70, exp: '2 years' }
    ],
    certs: ['AWS Cloud Practitioner'],
    totalExp: 5
  },
  { 
    id: 2, name: 'Bob Johnson', role: 'Backend Developer', avatar: 'BJ',
    skills: [
      { name: 'Node.js', level: 85, exp: '4 years' },
      { name: 'Python', level: 80, exp: '3 years' },
      { name: 'MongoDB', level: 75, exp: '3 years' },
      { name: 'Docker', level: 90, exp: '4 years' }
    ],
    certs: ['AWS Certified Solutions Architect'],
    totalExp: 6
  },
  { 
    id: 3, name: 'Charlie Davis', role: 'UX Designer', avatar: 'CD',
    skills: [
      { name: 'Figma', level: 95, exp: '5 years' },
      { name: 'User Research', level: 85, exp: '4 years' },
      { name: 'Prototyping', level: 90, exp: '5 years' },
      { name: 'CSS', level: 60, exp: '2 years' }
    ],
    certs: ['Google UX Design'],
    totalExp: 5
  },
  { 
    id: 4, name: 'Diana Evans', role: 'Product Manager', avatar: 'DE',
    skills: [
      { name: 'Agile', level: 95, exp: '7 years' },
      { name: 'Scrum', level: 90, exp: '5 years' },
      { name: 'Jira', level: 95, exp: '7 years' },
      { name: 'Python', level: 40, exp: '1 year' }
    ],
    certs: ['Certified Scrum Professional', 'Pragmatic Product Manager'],
    totalExp: 8
  },
  { 
    id: 5, name: 'Ethan Foster', role: 'QA Engineer', avatar: 'EF',
    skills: [
      { name: 'Selenium', level: 85, exp: '3 years' },
      { name: 'Jest', level: 80, exp: '2 years' },
      { name: 'Cypress', level: 80, exp: '2 years' },
      { name: 'JavaScript', level: 75, exp: '3 years' }
    ],
    certs: [],
    totalExp: 3
  }
];

export const ManagerSkillInventory = () => {
  const [skillSearch, setSkillSearch] = useState('');
  const [certSearch, setCertSearch] = useState('');
  const [minExp, setMinExp] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const filteredTalent = useMemo(() => {
    return mockTalentPool.filter(emp => {
      // Skill match
      const matchesSkill = skillSearch === '' || emp.skills.some(s => s.name.toLowerCase().includes(skillSearch.toLowerCase()));
      // Cert match
      const matchesCert = certSearch === '' || emp.certs.some(c => c.toLowerCase().includes(certSearch.toLowerCase()));
      // Exp match
      const matchesExp = minExp === '' || emp.totalExp >= parseInt(minExp, 10);
      
      return matchesSkill && matchesCert && matchesExp;
    });
  }, [skillSearch, certSearch, minExp]);

  const toggleEmployeeSelection = (emp) => {
    if (selectedEmployees.find(e => e.id === emp.id)) {
      setSelectedEmployees(selectedEmployees.filter(e => e.id !== emp.id));
    } else {
      if (selectedEmployees.length < 3) {
        setSelectedEmployees([...selectedEmployees, emp]);
      } else {
        alert("You can only compare up to 3 employees at a time.");
      }
    }
  };

  const getCommonSkills = () => {
    if (selectedEmployees.length === 0) return [];
    // Collect all unique skill names from selected employees
    const allSkills = new Set();
    selectedEmployees.forEach(emp => {
      emp.skills.forEach(s => allSkills.add(s.name));
    });
    return Array.from(allSkills).sort();
  };

  const commonSkills = getCommonSkills();

  return (
    <div className="manager-skills-page fade-in">
      <div className="page-header mb-xl flex-between">
        <div>
          <h1 className="text-3xl font-bold m-0 text-primary-color">Smart Skill Inventory</h1>
          <p className="text-secondary mt-sm m-0">Advanced search and comparison for team competencies.</p>
        </div>
        <button 
          className="btn btn-primary flex items-center gap-sm"
          disabled={selectedEmployees.length < 2}
          onClick={() => setShowComparison(true)}
        >
          <BarChart2 size={18} /> Compare Selected ({selectedEmployees.length})
        </button>
      </div>

      {!showComparison ? (
        <>
          {/* Advanced Search Panel */}
          <div className="advanced-search-panel mb-xl">
            <div className="search-grid">
              <div className="search-input-group">
                <label className="text-sm font-bold text-secondary mb-xs block">Skill Search</label>
                <div className="search-bar">
                  <Layers size={18} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="e.g. React, Python..." 
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    className="search-input"
                  />
                </div>
              </div>
              <div className="search-input-group">
                <label className="text-sm font-bold text-secondary mb-xs block">Certification</label>
                <div className="search-bar">
                  <Award size={18} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="e.g. AWS, Scrum..." 
                    value={certSearch}
                    onChange={(e) => setCertSearch(e.target.value)}
                    className="search-input"
                  />
                </div>
              </div>
              <div className="search-input-group">
                <label className="text-sm font-bold text-secondary mb-xs block">Min Experience (Years)</label>
                <div className="search-bar">
                  <Filter size={18} className="search-icon" />
                  <input 
                    type="number" 
                    placeholder="e.g. 5" 
                    value={minExp}
                    onChange={(e) => setMinExp(e.target.value)}
                    className="search-input"
                    min="0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="results-header mb-md flex-between">
            <h3 className="m-0 text-lg">Matching Talent ({filteredTalent.length})</h3>
            <span className="text-sm text-secondary">Select up to 3 to compare</span>
          </div>

          <div className="talent-grid">
            {filteredTalent.length > 0 ? (
              filteredTalent.map(emp => {
                const isSelected = selectedEmployees.some(e => e.id === emp.id);
                return (
                  <div 
                    key={emp.id} 
                    className={`talent-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleEmployeeSelection(emp)}
                  >
                    <div className="selection-checkbox">
                      {isSelected ? <div className="checked-circle"><Check size={14} /></div> : <div className="empty-circle"></div>}
                    </div>
                    <div className="talent-card-top">
                      <div className="emp-avatar">{emp.avatar}</div>
                      <div>
                        <h3 className="m-0 text-md font-bold">{emp.name}</h3>
                        <p className="m-0 text-sm text-secondary">{emp.role}</p>
                        <p className="m-0 text-xs text-primary-color mt-xs">{emp.totalExp} years exp</p>
                      </div>
                    </div>
                    <div className="talent-card-body mt-md">
                      <div className="skills-preview">
                        {emp.skills.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="skill-badge-sm">
                            {skill.name} <span className="text-xs opacity-70 ml-xs">{skill.level}%</span>
                          </span>
                        ))}
                        {emp.skills.length > 3 && (
                          <span className="skill-badge-sm">+{(emp.skills.length - 3)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="no-results col-span-full">
                <Users size={32} className="opacity-20 mb-sm" />
                <p>No talent found matching these precise criteria.</p>
              </div>
            )}
          </div>
        </>
      ) : (
        /* Comparison View */
        <div className="comparison-view animate-fade-in">
          <div className="flex-between mb-lg">
            <h2 className="m-0 text-xl flex items-center gap-sm">
              <BarChart2 size={24} className="text-primary-color" /> Skill Comparison Matrix
            </h2>
            <button className="btn btn-outline" onClick={() => setShowComparison(false)}>
              Back to Search
            </button>
          </div>

          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th className="feature-col">Feature / Skill</th>
                  {selectedEmployees.map(emp => (
                    <th key={emp.id} className="emp-col text-center">
                      <div className="flex flex-col items-center gap-sm">
                        <div className="emp-avatar mx-auto">{emp.avatar}</div>
                        <div>
                          <h3 className="m-0 text-md">{emp.name}</h3>
                          <p className="m-0 text-xs font-normal text-secondary">{emp.role}</p>
                        </div>
                        <button 
                          className="btn-icon-sm"
                          onClick={() => {
                            setSelectedEmployees(selectedEmployees.filter(e => e.id !== emp.id));
                            if (selectedEmployees.length <= 2) setShowComparison(false); // close if we drop below 2
                          }}
                          title="Remove from comparison"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="section-row">
                  <td colSpan={selectedEmployees.length + 1}>Overview</td>
                </tr>
                <tr>
                  <td className="font-bold">Total Experience</td>
                  {selectedEmployees.map(emp => (
                    <td key={emp.id} className="text-center">{emp.totalExp} years</td>
                  ))}
                </tr>
                <tr>
                  <td className="font-bold">Certifications</td>
                  {selectedEmployees.map(emp => (
                    <td key={emp.id} className="text-center">
                      {emp.certs.length > 0 ? (
                        <div className="flex flex-col gap-xs items-center">
                          {emp.certs.map((c, i) => <span key={i} className="cert-badge-sm">{c}</span>)}
                        </div>
                      ) : <span className="text-tertiary">-</span>}
                    </td>
                  ))}
                </tr>
                
                <tr className="section-row">
                  <td colSpan={selectedEmployees.length + 1}>Technical Proficiencies</td>
                </tr>
                
                {commonSkills.map(skillName => (
                  <tr key={skillName}>
                    <td className="font-bold">{skillName}</td>
                    {selectedEmployees.map(emp => {
                      const skill = emp.skills.find(s => s.name === skillName);
                      return (
                        <td key={emp.id} className="p-md">
                          {skill ? (
                            <div className="skill-compare-cell">
                              <div className="flex-between mb-xs">
                                <span className="text-xs text-secondary">{skill.exp}</span>
                                <span className="text-xs font-bold">{skill.level}%</span>
                              </div>
                              <div className="progress-bar-bg">
                                <div 
                                  className="progress-bar-fill" 
                                  style={{ width: `${skill.level}%`, backgroundColor: 'var(--color-primary)' }}
                                ></div>
                              </div>
                            </div>
                          ) : (
                            <div className="text-center text-tertiary">-</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
