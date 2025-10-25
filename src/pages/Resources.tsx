import React from 'react';

const Resources: React.FC = () => {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Resources</h1>
          <p>Important documents, templates, and links for faculty members</p>
        </div>
      </section>

      <section className="resources-section">
        <div className="container resources-grid">
          <div className="resource-card">
            <h3>Academic Calendar</h3>
            <p>Download the latest academic calendar for VIT Chennai.</p>
          </div>
          <div className="resource-card">
            <h3>Policies</h3>
            <p>Institutional policies and guidelines relevant to faculty.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
