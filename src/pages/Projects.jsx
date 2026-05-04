import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaTrophy } from 'react-icons/fa';
import './Pages.css';

const Projects = () => {
  return (
    <div className="page-container relative">
      <div className="bg-glow blob-2" style={{ top: '20%', right: '0' }}></div>
      <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center', fontWeight: '800' }}>Featured <span className="highlight">Projects</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem', zIndex: 10, position: 'relative' }}>

        {/* Fair Loan Approval System */}
        <div className="glass-card project-card">
          <div className="project-card-header">
            <div>
              <div style={{ color: '#eab308', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <FaTrophy /> 1st Prize Winner
              </div>
              <h3 className="project-title">Fair Loan Approval</h3>
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.7', flexGrow: 1 }}>
            Developed an unbiased, AI-based loan approval solution focused on Ethics and Responsible AI. Secured 1st Place in "Model, Not Code: Designing Intelligent Solutions 2026". Deployed a user-friendly frontend to evaluate applicants fairly using predictive machine learning.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <span className="skill-tag">Python</span>
            <span className="skill-tag">Machine Learning</span>
            <span className="skill-tag">React</span>
            <span className="skill-tag">Netlify</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: 'auto' }}>
            <a href="https://fair-loan-approval-using-ml.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn primary-btn">
              <FaExternalLinkAlt /> Live Demo
            </a>
            <a href="https://github.com/Karan4842/fair-loan-approval" target="_blank" rel="noopener noreferrer" className="btn secondary-btn">
              <FaGithub /> GitHub
            </a>
          </div>
        </div>

        {/* Drone Detection System */}
        <div className="glass-card project-card">
          <div className="project-card-header">
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>March 2026</div>
              <h3 className="project-title">Drone Detection System</h3>
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.7', flexGrow: 1 }}>
            Developed an AI-based surveillance system for detecting and tracking aerial threats in restricted zones. Implemented geofencing, threat scoring, evidence capture, and alert logging for real-time monitoring. Integrated backend APIs and dashboard interface.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <span className="skill-tag">Python</span>
            <span className="skill-tag">YOLO</span>
            <span className="skill-tag">OpenCV</span>
            <span className="skill-tag">FastAPI</span>
            <span className="skill-tag">React</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: 'auto' }}>
            <a href="https://github.com/Karan4842/DroneDetectionSystem" target="_blank" rel="noopener noreferrer" className="btn secondary-btn">
              <FaGithub /> View Code
            </a>
          </div>
        </div>

        {/* Fitness AI Project */}
        <div className="glass-card project-card">
          <div className="project-card-header">
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>Smart India Hackathon</div>
              <h3 className="project-title">Fitness AI</h3>
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.7', flexGrow: 1 }}>
            Built an ML-based posture correction and fitness guidance system with a responsive mobile UI. Used device camera and TensorFlow Lite for real-time body posture analysis. Improved engagement through smart workout suggestions and progress tracking.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <span className="skill-tag">Flutter</span>
            <span className="skill-tag">TensorFlow Lite</span>
            <span className="skill-tag">Firebase</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: 'auto' }}>
            <a href="https://github.com/Karan4842/Fit-Ai" target="_blank" rel="noopener noreferrer" className="btn secondary-btn">
              <FaGithub /> View Code
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Projects;
