import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBasketballBall, FaRunning, FaMedal, FaGraduationCap, FaUniversity, FaCodeBranch, FaChevronRight } from 'react-icons/fa';
import './Pages.css';

const Home = () => {
  // Simple typing effect for the subtitle
  const [text, setText] = useState('');
  const fullText = "Computer Science Undergraduate.";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page-container relative" style={{ display: 'flex', alignItems: 'center', minHeight: '85vh', paddingBottom: '6rem', position: 'relative' }}>
      
      {/* Background Glow Effects */}
      <div className="bg-glow blob-1"></div>
      <div className="bg-glow blob-2"></div>

      <div className="home-layout" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', width: '100%', position: 'relative', zIndex: 10 }}>
        
        {/* Left Side: Text & Content */}
        <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Header Section */}
          <div>
            <div className="status-badge">
              <span className="dot pulse"></span> Available for Internships
            </div>
            <h1 className="hero-title">
              Hello, I'm <br/><span className="highlight">Karan Kumar</span>
            </h1>
            <h2 className="typing-text">{text}<span className="cursor">|</span></h2>
            <p className="hero-desc">
              I specialize in Java, Machine Learning, Deep Learning, and Full-Stack Development to solve real-world problems and build intelligent systems.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon-wrapper secondary-glow">
                <FaGraduationCap />
              </div>
              <div>
                <div className="stat-label">Degree Status</div>
                <div className="stat-value">B.Tech CS Undergrad</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper primary-glow">
                <FaUniversity />
              </div>
              <div>
                <div className="stat-label">Academic Standing</div>
                <div className="stat-value">CGPA: 8.78/10</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper yellow-glow">
                <FaCodeBranch />
              </div>
              <div>
                <div className="stat-label">Focus Area</div>
                <div className="stat-value">AI/ML & Frontend</div>
              </div>
            </div>
          </div>

          {/* Interests Section */}
          <div className="interests-section">
            <h3 className="section-subtitle">Interests & Extracurriculars</h3>
            <div className="interests-grid">
              <div className="interest-pill">
                <FaBasketballBall style={{ color: '#f97316' }} /> <span>Basketball (Zonal Runner-Up)</span>
              </div>
              <div className="interest-pill">
                <FaRunning style={{ color: '#3b82f6' }} /> <span>Athletics (High & Broad Jump)</span>
              </div>
              <div className="interest-pill">
                <FaMedal style={{ color: '#eab308' }} /> <span>NCC (A & B Certificate)</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <Link to="/projects" className="btn primary-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Explore My Work <FaChevronRight style={{ fontSize: '0.8rem' }} />
            </Link>
            <Link to="/contact" className="btn secondary-btn" style={{ border: '1px solid var(--glass-border)', color: 'white' }}>Get In Touch</Link>
          </div>
        </div>

        {/* Right Side: Profile Picture */}
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
          <div className="profile-img-wrapper">
            <div className="profile-img-container">
              <img 
                src="/profile.png" 
                alt="Karan Kumar" 
                className="profile-img" 
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://ui-avatars.com/api/?name=Karan+Kumar&background=3b82f6&color=fff&size=512&font-size=0.33";
                }} 
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
