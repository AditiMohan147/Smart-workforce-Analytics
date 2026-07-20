import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/role-selection', { replace: true });
    }
  };

  return (
    <div className="login-page">
      


      <div className="login-container animate-fade-in">
        <div className="login-form-card">
          <h1 className="sign-in-title">Sign in</h1>
          <p className="sign-in-subtitle">Stay updated on your professional world</p>

          <form onSubmit={handleSubmit} className="sign-in-form">
            <div className="form-group">
              <input 
                type="text" 
                className="form-control-outline" 
                placeholder="Email or Phone" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div className="form-group password-group">
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="form-control-outline" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <button 
                type="button" 
                className="show-password-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'hide' : 'show'}
              </button>
            </div>

            <div className="forgot-password-container">
              <a href="#" className="forgot-password-link">Forgot password?</a>
            </div>

            <button type="submit" className="btn-sign-in">
              Sign in
            </button>
            
            <div className="divider-container">
              <span className="divider-line"></span>
              <span className="divider-text">or</span>
              <span className="divider-line"></span>
            </div>
            
            <button type="button" className="btn-apple-sign-in">
              <svg viewBox="0 0 384 512" width="16" height="16" className="apple-icon">
                <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
              </svg>
              Sign in with Apple
            </button>
          </form>
        </div>

        <div className="create-account-container">
          New to Smart Workforce? <a href="#" className="create-account-link">Create account</a>
        </div>
      </div>
    </div>
  );
};
