import React from 'react';
import { Code2, Database, LayoutTemplate, TerminalSquare, ExternalLink } from 'lucide-react';
import './Skills.css';

const skillsData = [
  {
    category: 'Frontend Development',
    icon: <LayoutTemplate className="text-primary" size={24} />,
    languages: [
      { name: 'React', description: 'A JavaScript library for building user interfaces.', url: 'https://codeswithpayal.hashnode.dev/series/react-deep-dive-fundamentals-to-projects' },
      { name: 'JavaScript', description: 'The programming language of the Web.', url: 'https://codeswithpayal.hashnode.dev/series/mastering-javascript-basics-to-advanced' },
      { name: 'HTML', description: 'The building blocks of the web.', url: 'https://codeswithpayal.hashnode.dev/series/basic-to-advance-html' },
      { name: 'CSS', description: 'A utility-first CSS framework.', url: 'https://codeswithpayal.hashnode.dev/series/basic-to-advance-css' }
    ]
  },
  {
    category: 'Backend Development',
    icon: <TerminalSquare className="text-secondary" size={24} />,
    languages: [
      { name: 'Node.js', description: 'JavaScript runtime built on Chrome\'s V8 engine.', url: 'https://codeswithpayal.hashnode.dev/series/nodejs-complete-guide' },
      { name: 'Python', description: 'A programming language that lets you work quickly.', url: 'https://www.python.org/' },
      { name: 'Java', description: 'A high-level, class-based, object-oriented programming language.', url: 'https://dev.java/' }
    ]
  },
  {
    category: 'Database & Others',
    icon: <Database className="text-accent" size={24} />,
    languages: [
      { name: 'MongoDB', description: 'A document-based, distributed database.', url: 'https://www.mongodb.com/' },
      { name: 'PostgreSQL', description: 'The world\'s most advanced open source relational database.', url: 'https://www.postgresql.org/' },
      { name: 'Git', description: 'A free and open source distributed version control system.', url: 'https://codeswithpayal.hashnode.dev/series/git-github-mastery-series' }
    ]
  }
];

const Skills = () => {
  return (
    <div className="skills-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Explore <span className="text-gradient">Skills</span></h1>
        <p className="page-subtitle">Click on any technology to dive straight into its official documentation.</p>
      </div>

      <div className="skills-layout">
        {skillsData.map((section, idx) => (
          <div key={idx} className="skill-section">
            <h2 className="skill-category">
              {section.icon}
              {section.category}
            </h2>
            <div className="skills-grid">
              {section.languages.map((lang, lIdx) => (
                <a 
                  key={lIdx} 
                  href={lang.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="glass-card skill-card"
                >
                  <div className="skill-card-header">
                    <h3>{lang.name}</h3>
                    <ExternalLink size={16} className="external-icon" />
                  </div>
                  <p>{lang.description}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
