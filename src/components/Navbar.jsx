import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, LayoutDashboard, MessageSquare, Briefcase, FileText, Code2 } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/interview', label: 'Interview QA', icon: <MessageSquare size={18} /> },
    { path: '/portfolio', label: 'Portfolio', icon: <Briefcase size={18} /> },
    { path: '/resume', label: 'Resume', icon: <FileText size={18} /> },
    { path: '/skills', label: 'Skills', icon: <Code2 size={18} /> },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <Brain className="logo-icon" size={28} />
          <span className="text-gradient">SkillEdu</span>
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
