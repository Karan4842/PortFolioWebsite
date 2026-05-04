import React from 'react';
import './Pages.css';

const Certifications = () => {
  return (
    <div className="page-container">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Certifications & Achievements</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div className="glass-card">
          <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)', marginBottom: '1.5rem' }}>Certifications</h3>
          <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span>NCC Certificate - A & B (Sainik School Purulia)</span>
              <span className="text-muted">Oct 2020 & Mar 2023</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span>Smart India Hackathon Certificate (Govt of India | Galgotias)</span>
              <span className="text-muted">Sep 2025</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span>East Zone Basketball Runners up (Sainik School Imphal)</span>
              <span className="text-muted">2019-2020</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <span>AI Innovation Forum (NVIDIA DLI & Generative AI)</span>
              <span className="text-muted">Nov 2025</span>
            </li>
          </ul>
        </div>

        <div className="glass-card">
          <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)', marginBottom: '1.5rem' }}>Achievements</h3>
          <ul style={{ marginLeft: '1.5rem', color: 'var(--text-main)', lineHeight: '1.8' }}>
            <li><strong>Basketball East Zone Runner-Up</strong>, represented school team at zonal level among 11+ schools.</li>
            <li><strong>Smart India Hackathon:</strong> Developed an AI-based fitness and posture improvement solution.</li>
            <li><strong>Athletics:</strong> High Jump, Broad Jump, Hurdles (Certificates).</li>
            <li><strong>Secured 1st Place in "Model, Not Code: Designing Intelligent Solutions 2026"</strong> for developing an AI-based solution focused on Ethics, Bias, and Responsible AI.</li>
          </ul>
        </div>

        <div className="glass-card">
          <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)', marginBottom: '1.5rem' }}>Education & Internships</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.2rem' }}>AI-ML Virtual Internship | EdunetSkills / Google</strong>
                <span className="text-muted">Oct 2024 - Dec 2024</span>
              </div>
              <p className="text-muted">Data preprocessing, model training using Python-based ML algorithms.</p>
            </div>
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.2rem' }}>Galgotias University</strong>
                <span className="text-muted">Oct 2023 - July 2027</span>
              </div>
              <p className="text-muted">B.Tech in Computer Science; CGPA: 8.78/10</p>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.2rem' }}>Sainik School Purulia</strong>
                <span className="text-muted">Mar 2021 - Mar 2022</span>
              </div>
              <p className="text-muted">Senior Secondary (Class XII); 78%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
