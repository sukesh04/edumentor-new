import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>EduMentor</h3>
          <p>Empowering faculty excellence at VIT Chennai through comprehensive induction programs.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/modules">FIP Modules</a></li>
            <li><a href="/resources">Resources</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <p>Email: fip-support@vit.ac.in</p>
          <p>Phone: +91 44 3993 1555</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2025 VIT Chennai. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
