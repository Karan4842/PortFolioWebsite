import React from 'react';
import './Pages.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages & Core",
      skills: ["Java", "MySQL", "Data Structures & Algorithms", "OOPS", "DBMS"]
    },
    {
      title: "AI & Machine Learning",
      skills: ["Machine Learning Fundamentals", "Deep Learning Basics", "Python", "YOLO", "OpenCV", "TensorFlow Lite"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "FastAPI", "React", "Flutter", "Firebase"]
    },
    {
      title: "Soft Skills",
      skills: ["Leadership", "Teamwork", "Time Management", "Communication"]
    }
  ];

  return (
    <div className="page-container">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Technical Skills</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {skillCategories.map((category, idx) => (
          <div key={idx} className="glass-card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>{category.title}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
