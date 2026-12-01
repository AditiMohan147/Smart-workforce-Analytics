import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api, setAuthToken } from '../api';
import './Login.css';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      setError('Email and password are required.');
      return;
    }

    setError('');
    setInfoMessage('');

    if (trimmedEmail === 'demo@example.com') {
      localStorage.removeItem('userProfileData');
      localStorage.removeItem('isProfileComplete');
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', 'student');
      window.dispatchEvent(new Event('storage'));
      navigate('/role-selection', { replace: true });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.auth.login({ email: trimmedEmail, password });
      setAuthToken(response.token);
      localStorage.removeItem('userProfileData');
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', response.user.role);

      let profileComplete = response.isProfileComplete;
      if (typeof profileComplete !== 'boolean') {
        try {
          const profileData = await api.profile.get();
          profileComplete = Boolean(profileData && Object.keys(profileData).length > 0);
        } catch {
          profileComplete = false;
        }
      }
      localStorage.setItem('isProfileComplete', profileComplete ? 'true' : 'false');

      window.dispatchEvent(new Event('storage'));
      navigate('/role-selection', { replace: true });
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        setError('Unable to reach the server. Please make sure the backend is running.');
      } else {
        setError(err.message || 'Invalid credentials');
      }
    } finally {
      setIsSubmitting(false);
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
            {infoMessage && (
              <div className="p-sm mb-md rounded text-sm font-medium" style={{ backgroundColor: '#eef6ff', color: '#0a66c2', border: '1px solid #b6d4fe' }}>
                {infoMessage}
              </div>
            )}
            <div className="form-group">
              <input 
                type="email" 
                className="form-control-outline" 
                placeholder="Email" 
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                required 
              />
            </div>

            <div className="form-group password-group">
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="form-control-outline" 
                placeholder="Password" 
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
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
              <button
                type="button"
                className="forgot-password-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                onClick={() => setInfoMessage('Password reset is not configured yet. Please double-check your registered email or create a new account.')}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn-sign-in" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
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
