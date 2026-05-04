import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhoneAlt, FaCode, FaChartLine } from 'react-icons/fa';
import './Pages.css';

const Contact = () => {
  return (
    <div className="page-container relative" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Background glow for consistency */}
      <div className="bg-glow blob-1" style={{ width: '300px', height: '300px', left: '10%' }}></div>
      <div className="bg-glow blob-2" style={{ width: '400px', height: '400px', right: '10%' }}></div>

      <h2 style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center', fontWeight: '800' }}>Let's <span className="highlight">Connect</span></h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem', textAlign: 'center', maxWidth: '600px' }}>
        I am actively seeking new opportunities, internships, and collaborative projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', width: '100%', justifyContent: 'center', zIndex: 10 }}>
        
        {/* Direct Contact Info */}
        <div className="glass-card" style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Contact Details</h3>
          <a href="mailto:karan4842kumar@gmail.com" className="contact-detail-link">
            <div className="stat-icon-wrapper primary-glow"><FaEnvelope /></div>
            <div>
              <div className="stat-label">Email Me</div>
              <div style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>karan4842kumar@gmail.com</div>
            </div>
          </a>
          <div className="contact-detail-link" style={{ cursor: 'default' }}>
            <div className="stat-icon-wrapper secondary-glow"><FaPhoneAlt /></div>
            <div>
              <div className="stat-label">Call Me</div>
              <div style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>+91-7491964134</div>
            </div>
          </div>
        </div>

        {/* Social Networks Grid */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="https://www.linkedin.com/in/karan-kumar-80a1622a8/" target="_blank" rel="noopener noreferrer" className="social-network-card hover-linkedin">
            <FaLinkedin /> <span>Connect on LinkedIn</span>
          </a>
          <a href="https://github.com/Karan4842" target="_blank" rel="noopener noreferrer" className="social-network-card hover-github">
            <FaGithub /> <span>Follow on GitHub</span>
          </a>
          <a href="https://leetcode.com/u/8KGdbFbstQ/" target="_blank" rel="noopener noreferrer" className="social-network-card hover-leetcode">
            <FaCode /> <span>Solve on LeetCode</span>
          </a>
          <a href="https://codolio.com/profile/KaRaNkUmAr" target="_blank" rel="noopener noreferrer" className="social-network-card hover-codolio">
            <FaChartLine /> <span>View on Codolio</span>
          </a>
          <a href="https://www.instagram.com/rajput_karan42/" target="_blank" rel="noopener noreferrer" className="social-network-card hover-instagram">
            <FaInstagram /> <span>Follow on Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
