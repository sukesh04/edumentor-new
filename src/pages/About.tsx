import React from 'react';

const About: React.FC = () => {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>About Faculty Induction Programme</h1>
          <p>Discover how EduMentor transforms new faculty members into effective educators and researchers</p>
        </div>
      </section>

      <section className="mission-vision">
        <div className="container mv-grid">
          <div className="mv-card">
            <div className="mv-icon"><i className="fas fa-bullseye"></i></div>
            <h2>Our Mission</h2>
            <p>To support new faculty in adapting to the institutional culture and enhancing teaching effectiveness through comprehensive guidance, structured learning modules, and continuous professional development opportunities.</p>
          </div>
          <div className="mv-card">
            <div className="mv-icon"><i className="fas fa-eye"></i></div>
            <h2>Our Vision</h2>
            <p>To develop faculty into effective educators and researchers aligned with VIT's academic values, fostering innovation, excellence, and commitment to student success in higher education.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
