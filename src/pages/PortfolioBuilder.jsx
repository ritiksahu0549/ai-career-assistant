import React, { useState } from 'react';
import { User, Mail, GitBranch, Globe, Code, Layers } from 'lucide-react';
import './PortfolioBuilder.css';

const PortfolioBuilder = () => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    email: '',
    github: '',
    website: '',
    skills: '',
    projectTitle: '',
    projectDesc: ''
  });

  const [preview, setPreview] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePreview = () => setPreview(!preview);

  return (
    <div className="portfolio-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Portfolio <span className="text-gradient">Builder</span></h1>
        <p className="page-subtitle">Generate a beautiful portfolio page instantly.</p>
      </div>

      {!preview ? (
        <div className="glass-card form-card mx-auto max-w-2xl">
          <div className="form-section">
            <h3 className="section-title"><User size={18} /> Personal Info</h3>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-control" placeholder="John Doe" onChange={handleChange} value={formData.name} />
            </div>
            <div className="form-group">
              <label className="form-label">Professional Role</label>
              <input type="text" name="role" className="form-control" placeholder="Frontend Developer" onChange={handleChange} value={formData.role} />
            </div>
            <div className="form-group">
              <label className="form-label">Short Bio</label>
              <textarea name="bio" className="form-control" rows="3" placeholder="I love building beautiful UI..." onChange={handleChange} value={formData.bio}></textarea>
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title"><Globe size={18} /> Links & Contact</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Email</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input type="email" name="email" className="form-control pl-10" placeholder="john@example.com" onChange={handleChange} value={formData.email} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">GitHub URL</label>
                <div className="input-with-icon">
                  <GitBranch size={16} className="input-icon" />
                  <input type="text" name="github" className="form-control pl-10" placeholder="github.com/johndoe" onChange={handleChange} value={formData.github} />
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title"><Code size={18} /> Skills & Projects</h3>
            <div className="form-group">
              <label className="form-label">Key Skills (comma separated)</label>
              <input type="text" name="skills" className="form-control" placeholder="React, Node.js, CSS" onChange={handleChange} value={formData.skills} />
            </div>
            <div className="form-group">
              <label className="form-label">Featured Project Title</label>
              <input type="text" name="projectTitle" className="form-control" placeholder="E-commerce App" onChange={handleChange} value={formData.projectTitle} />
            </div>
            <div className="form-group">
              <label className="form-label">Project Description</label>
              <textarea name="projectDesc" className="form-control" rows="2" placeholder="A full-stack app built with..." onChange={handleChange} value={formData.projectDesc}></textarea>
            </div>
          </div>

          <button className="btn btn-primary w-full" onClick={togglePreview}>
            <Layers size={18} /> Generate Portfolio
          </button>
        </div>
      ) : (
        <div className="portfolio-preview animate-fade-in">
          <button className="btn btn-secondary back-btn" onClick={togglePreview}>
            ← Back to Edit
          </button>
          
          <div className="preview-content">
            <div className="preview-hero">
              <div className="preview-avatar">{formData.name ? formData.name.charAt(0) : 'U'}</div>
              <h1 className="preview-name">{formData.name || 'Your Name'}</h1>
              <p className="preview-role text-gradient">{formData.role || 'Your Role'}</p>
              <p className="preview-bio">{formData.bio || 'Your short bio will appear here. Write something interesting about yourself!'}</p>
              
              <div className="preview-links">
                {formData.email && <a href={`mailto:${formData.email}`} className="preview-link"><Mail size={18}/></a>}
                {formData.github && <a href={`https://${formData.github.replace('https://', '')}`} target="_blank" rel="noreferrer" className="preview-link"><GitBranch size={18}/></a>}
              </div>
            </div>

            <div className="preview-body">
              <div className="preview-section glass-card">
                <h3>Skills</h3>
                <div className="preview-skills">
                  {(formData.skills ? formData.skills.split(',') : ['React', 'JavaScript', 'CSS']).map((skill, i) => (
                    <span key={i} className="skill-tag">{skill.trim()}</span>
                  ))}
                </div>
              </div>

              <div className="preview-section glass-card">
                <h3>Featured Project</h3>
                <div className="preview-project">
                  <h4>{formData.projectTitle || 'Project Title'}</h4>
                  <p>{formData.projectDesc || 'Project description goes here. Describe what you built and the technologies used.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioBuilder;
