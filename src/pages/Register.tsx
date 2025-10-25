import React from 'react';

const Register: React.FC = () => {
  return (
    <div className="auth-page container">
      <div className="auth-card">
        <h2>Register</h2>
        <form id="register-form">
          <div className="form-group">
            <label htmlFor="register-name">Full Name</label>
            <input type="text" id="register-name" required />
          </div>
          <div className="form-group">
            <label htmlFor="register-email">Email</label>
            <input type="email" id="register-email" required />
          </div>
          <div className="form-group">
            <label htmlFor="register-password">Password</label>
            <input type="password" id="register-password" required />
          </div>
          <div className="form-group">
            <label htmlFor="confirm-password">Confirm Password</label>
            <input type="password" id="confirm-password" required />
          </div>
          <div className="form-group">
            <label><input type="checkbox" id="accept-terms" /> I accept the terms and conditions</label>
          </div>
          <button type="submit" className="btn btn-primary" id="register-btn">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
