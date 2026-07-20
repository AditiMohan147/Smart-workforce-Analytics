import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      // Accept demo@example.com as a fallback so we don't lock ourselves out of demoing
      if (email !== 'demo@example.com' && !users.includes(email)) {
        setError('Account not found. Please create an account first.');
        return;
      }
      setError('');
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
            {error && (
              <div className="login-error text-danger bg-red-light p-sm mb-md rounded text-sm font-medium border border-danger">
                {error}
              </div>
            )}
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
            

          </form>
        </div>

        <div className="create-account-container">
          New to Smart Workforce? <Link to="/signup" className="create-account-link">Create account</Link>
        </div>
      </div>
    </div>
  );
};
