import React from 'react';

const Home: React.FC = () => {
  return (
    <div>
      <section className="hero">
        <div className="hero-container container">
          <div className="hero-content">
            <h1 className="hero-title">EduMentor</h1>
            <p className="hero-subtitle">Faculty Induction Portal for VIT Chennai</p>
            <p className="hero-description">A guided platform for new faculty members to engage, learn, and grow with VIT Chennai's academic excellence.</p>
            <div className="hero-buttons">
              <a href="/register" className="btn btn-primary">Get Started</a>
              <a href="/modules" className="btn btn-secondary">View Modules</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-graphic">
              <i className="fas fa-chalkboard-teacher"></i>
            </div>
          </div>
        </div>
      </section>

      <section className="highlights">
        <div className="container">
          <h2 className="section-title">Why Choose EduMentor?</h2>
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-icon"><i className="fas fa-compass"></i></div>
              <h3>Orientation Resources</h3>
              <p>Comprehensive resources to help you understand VIT Chennai's culture, values, and academic framework.</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon"><i className="fas fa-book-open"></i></div>
              <h3>Training Modules</h3>
              <p>Six structured modules covering teaching methodologies, research practices, and professional development.</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon"><i className="fas fa-chart-line"></i></div>
              <h3>Progress Tracking</h3>
              <p>Monitor your learning journey with visual progress indicators and achievement badges.</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon"><i className="fas fa-file-alt"></i></div>
              <h3>Institutional Policies</h3>
              <p>Access important documents, policies, and guidelines essential for faculty members.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
