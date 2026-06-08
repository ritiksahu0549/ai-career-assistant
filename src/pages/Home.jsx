import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, BrainCircuit, Target } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section animate-fade-in">
        <div className="hero-badge">
          <Sparkles size={16} className="text-primary" />
          <span>AI-Powered Career Growth</span>
        </div>
        <h1 className="hero-title">
          Supercharge Your Career with <br />
          <span className="text-gradient">SkillEdu AI</span>
        </h1>
        <p className="hero-subtitle">
          Your personal AI assistant for interview prep, portfolio creation,
          resume building, and skill mastery. All in one place.
        </p>
        <div className="hero-cta">
          <Link to="/dashboard" className="btn btn-primary">
            Get Started <ArrowRight size={18} />
          </Link>
          <Link to="/skills" className="btn btn-secondary">
            Explore Skills
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="glass-card feature-card animate-fade-in delay-100">
          <div className="feature-icon-wrapper bg-primary-light">
            <BrainCircuit size={24} className="text-primary" />
          </div>
          <h3>Smart Interview Prep</h3>
          <p>Practice with AI-curated interview questions and detailed answers tailored to your target role.</p>
        </div>

        <div className="glass-card feature-card animate-fade-in delay-200">
          <div className="feature-icon-wrapper bg-secondary-light">
            <Target size={24} className="text-secondary" />
          </div>
          <h3>Pro Resume Builder</h3>
          <p>Create ATS-friendly resumes in minutes and download them instantly as PDF.</p>
        </div>

        <div className="glass-card feature-card animate-fade-in delay-300">
          <div className="feature-icon-wrapper bg-accent-light">
            <Sparkles size={24} className="text-accent" />
          </div>
          <h3>Instant Portfolios</h3>
          <p>Showcase your projects and skills with beautifully generated portfolio pages.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
