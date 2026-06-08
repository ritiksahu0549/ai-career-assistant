import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, BookOpen, Star, Clock } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container animate-fade-in">
      <h1 className="page-title">Welcome back, <span className="text-gradient">Explorer</span></h1>
      
      <div className="stats-grid">
        <div className="glass-card stat-card">
          <div className="stat-header">
            <h3>Skills Learned</h3>
            <BookOpen className="text-primary" size={20} />
          </div>
          <p className="stat-value">12</p>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-header">
            <h3>Interview Score</h3>
            <Star className="text-secondary" size={20} />
          </div>
          <p className="stat-value">85%</p>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-header">
            <h3>Time Spent</h3>
            <Activity className="text-accent" size={20} />
          </div>
          <p className="stat-value">24h</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="glass-card recent-activity">
          <h2>Recent Activity</h2>
          <ul className="activity-list">
            <li className="activity-item">
              <Clock size={16} className="text-muted" />
              <span>Practiced React Interview Questions</span>
              <span className="activity-time">2h ago</span>
            </li>
            <li className="activity-item">
              <Clock size={16} className="text-muted" />
              <span>Updated Resume: Frontend Dev</span>
              <span className="activity-time">1d ago</span>
            </li>
            <li className="activity-item">
              <Clock size={16} className="text-muted" />
              <span>Generated new Portfolio</span>
              <span className="activity-time">3d ago</span>
            </li>
          </ul>
        </div>

        <div className="glass-card quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <Link to="/resume" className="btn btn-primary">Build Resume</Link>
            <Link to="/portfolio" className="btn btn-secondary">Update Portfolio</Link>
            <Link to="/interview" className="btn btn-secondary">Practice Interview</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
