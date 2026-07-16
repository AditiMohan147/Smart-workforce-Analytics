import React, { useState, useMemo } from 'react';
import { Search, Code, Database, Cloud, Award, MapPin, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SkillInventory.css';

const mockEmployees = [
  {
    id: 1,
    name: 'John Doe',
    initials: 'JD',
    role: 'Senior Software Engineer',
    location: 'San Francisco, CA',
    experience: 5,
    skills: {
      languages: ['JavaScript', 'TypeScript', 'Python'],
      frameworks: ['React', 'Node.js', 'Express'],
      databases: ['MongoDB', 'PostgreSQL'],
      cloud: ['AWS'],
      certifications: ['AWS Solutions Architect']
    }
  },
  {
    id: 2,
    name: 'Jane Smith',
    initials: 'JS',
    role: 'Backend Engineer',
    location: 'New York, NY',
    experience: 3,
    skills: {
      languages: ['Java', 'C#', '.NET', 'SQL'],
      frameworks: ['Spring Boot', 'ASP.NET'],
      databases: ['MySQL', 'SQL Server'],
      cloud: ['Azure'],
      certifications: ['Azure Fundamentals']
    }
  },
  {
    id: 3,
    name: 'Robert Chen',
    initials: 'RC',
    role: 'DevOps Engineer',
    location: 'Remote',
    experience: 7,
    skills: {
      languages: ['Python', 'Go', 'Bash'],
      frameworks: ['React'],
      databases: ['MongoDB'],
      cloud: ['AWS', 'GCP'],
      certifications: ['AWS DevOps Professional']
    }
  },
  {
    id: 4,
    name: 'Emily Davis',
    initials: 'ED',
    role: 'Full Stack Developer',
    location: 'Austin, TX',
    experience: 4,
    skills: {
      languages: ['JavaScript', 'Ruby', 'SQL'],
      frameworks: ['React', 'Ruby on Rails'],
      databases: ['PostgreSQL'],
      cloud: ['AWS'],
      certifications: []
    }
  },
  {
    id: 5,
    name: 'Michael Wilson',
    initials: 'MW',
    role: 'Data Engineer',
    location: 'Chicago, IL',
    experience: 6,
    skills: {
      languages: ['Python', 'Scala', 'SQL'],
      frameworks: ['Hadoop', 'Spark'],
      databases: ['PostgreSQL', 'Snowflake'],
      cloud: ['AWS', 'Azure'],
      certifications: ['AWS Data Analytics']
    }
  }
];

// Flat lists for filters
const filterOptions = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', '.NET', 'SQL', 'Go', 'Ruby', 'Scala'],
  frameworks: ['React', 'Node.js', 'Spring Boot', 'ASP.NET', 'Ruby on Rails', 'Hadoop', 'Spark', 'Express'],
  databases: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server', 'Snowflake'],
  cloud: ['AWS', 'Azure', 'GCP'],
  certifications: ['AWS Solutions Architect', 'Azure Fundamentals', 'AWS DevOps Professional', 'AWS Data Analytics']
};

export const SkillInventory = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    languages: [],
    frameworks: [],
    databases: [],
    cloud: [],
    certifications: []
  });

  const handleCheckboxChange = (category, value) => {
    setFilters(prev => {
      const current = prev[category];
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter(item => item !== value) };
      } else {
        return { ...prev, [category]: [...current, value] };
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      languages: [],
      frameworks: [],
      databases: [],
      cloud: [],
      certifications: []
    });
  };

  const filteredEmployees = useMemo(() => {
    return mockEmployees.filter(emp => {
      // AND logic: employee must have ALL selected skills across categories
      const selectedLangs = filters.languages;
      const selectedFws = filters.frameworks;
      const selectedDbs = filters.databases;
      const selectedCloud = filters.cloud;
      const selectedCerts = filters.certifications;

      const hasLangs = selectedLangs.length === 0 || selectedLangs.every(l => emp.skills.languages.includes(l));
      const hasFws = selectedFws.length === 0 || selectedFws.every(f => emp.skills.frameworks.includes(f));
      const hasDbs = selectedDbs.length === 0 || selectedDbs.every(d => emp.skills.databases.includes(d));
      const hasCloud = selectedCloud.length === 0 || selectedCloud.every(c => emp.skills.cloud.includes(c));
      const hasCerts = selectedCerts.length === 0 || selectedCerts.every(c => emp.skills.certifications.includes(c));

      return hasLangs && hasFws && hasDbs && hasCloud && hasCerts;
    });
  }, [filters]);

  const activeFiltersCount = Object.values(filters).flat().length;

  const isSkillMatched = (skillName) => {
    return Object.values(filters).flat().includes(skillName);
  };

  const renderFilterSection = (title, icon, category, options) => (
    <div className="filter-section">
      <div className="filter-section-title">
        {icon} {title}
      </div>
      <div className="filter-checkbox-group">
        {options.map(opt => (
          <label key={opt} className="filter-checkbox">
            <input 
              type="checkbox" 
              checked={filters[category].includes(opt)}
              onChange={() => handleCheckboxChange(category, opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="skills-page animate-fade-in">
      <aside className="skills-sidebar">
        <div className="skills-sidebar-header">
          <h3 className="m-0 flex items-center gap-sm"><Search size={18} /> Filters</h3>
          {activeFiltersCount > 0 && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear All ({activeFiltersCount})
            </button>
          )}
        </div>
        <div className="skills-sidebar-content">
          {renderFilterSection('Programming Languages', <Code size={16} />, 'languages', filterOptions.languages)}
          {renderFilterSection('Frameworks & Libraries', <Code size={16} />, 'frameworks', filterOptions.frameworks)}
          {renderFilterSection('Databases', <Database size={16} />, 'databases', filterOptions.databases)}
          {renderFilterSection('Cloud Platforms', <Cloud size={16} />, 'cloud', filterOptions.cloud)}
          {renderFilterSection('Certifications', <Award size={16} />, 'certifications', filterOptions.certifications)}
        </div>
      </aside>

      <div className="skills-main">
        <div className="skills-header">
          <h2 className="m-0">Skill Inventory</h2>
          <span className="text-secondary font-medium">{filteredEmployees.length} Results</span>
        </div>

        {filteredEmployees.length > 0 ? (
          <div className="skills-grid">
            {filteredEmployees.map(emp => {
              // Combine all skills for display
              const allSkills = [
                ...emp.skills.languages, 
                ...emp.skills.frameworks, 
                ...emp.skills.databases, 
                ...emp.skills.cloud,
                ...emp.skills.certifications
              ];
              
              // Sort skills so matched ones appear first
              const displaySkills = allSkills.sort((a, b) => {
                const aMatch = isSkillMatched(a);
                const bMatch = isSkillMatched(b);
                if (aMatch && !bMatch) return -1;
                if (!aMatch && bMatch) return 1;
                return 0;
              }).slice(0, 7);

              return (
                <div key={emp.id} className="employee-card">
                  <div className="employee-header">
                    <div className="employee-avatar">{emp.initials}</div>
                    <div className="employee-info">
                      <h4 className="employee-name">{emp.name}</h4>
                      <p className="employee-role">{emp.role}</p>
                    </div>
                  </div>
                  
                  <div className="employee-stats">
                    <div className="employee-stat"><Briefcase size={12}/> {emp.experience} Yrs Exp</div>
                    <div className="employee-stat"><MapPin size={12}/> {emp.location}</div>
                  </div>

                  <div className="employee-skills">
                    <div className="skill-pills">
                      {displaySkills.map(skill => (
                        <span key={skill} className={`skill-pill ${isSkillMatched(skill) ? 'match' : ''}`}>
                          {skill}
                        </span>
                      ))}
                      {allSkills.length > 7 && (
                        <span className="skill-pill">+{allSkills.length - 7} more</span>
                      )}
                    </div>
                  </div>

                  <button className="view-profile-btn" onClick={() => navigate('/profile')}>
                    View Full Profile
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="no-results glass-panel">
            <Search size={48} className="text-tertiary mb-md" />
            <h3 className="m-0 mb-sm">No matching employees found</h3>
            <p className="text-secondary m-0">Try adjusting or clearing your filters to see more results.</p>
            <button className="view-profile-btn mt-md" style={{ width: 'auto', padding: '8px 24px' }} onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
