import React from 'react';

const Login: React.FC = () => {
  return (
    <div className="auth-page container">
      <div className="auth-card">
        <h2>Login</h2>
        <form id="login-form">
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input type="email" id="login-email" required />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input type="password" id="login-password" required />
          </div>
          <button type="submit" className="btn btn-primary" id="login-btn"><span className="btn-text">Login</span><span className="btn-loading" style={{ display: 'none' }}>Sending...</span></button>
        </form>
      </div>
    </div>
  );
};

export default Login;
