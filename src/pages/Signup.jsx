import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api';
import { GoogleAuthButton } from '../components/auth/GoogleAuthButton';
import { completeAuthSession } from '../utils/authSession';
import './Login.css';

export const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return 'Password must be at least 6 characters long.';
    if (!/[A-Z]/.test(pwd)) return 'Password must contain at least one uppercase letter.';
    if (!/[a-z]/.test(pwd)) return 'Password must contain at least one lowercase letter.';
    if (!/[0-9]/.test(pwd)) return 'Password must contain at least one number.';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) return 'Password must contain at least one special character.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedName || !trimmedEmail || !password) {
      setError('Name, email, and password are required.');
      return;
    }

    const pwdError = validatePassword(password);
    if (pwdError) {
      setError(pwdError);
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const response = await api.auth.signup({ name: trimmedName, email: trimmedEmail, password });
      await completeAuthSession(response, navigate);
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        setError('Unable to reach the server. Please make sure the backend is running.');
      } else {
        setError(err.message || 'An error occurred during sign up');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container animate-fade-in">
        <div className="login-form-card">
          <h1 className="sign-in-title">Create Account</h1>
          <p className="sign-in-subtitle">Join the Smart Workforce platform</p>

          <form onSubmit={handleSubmit} className="sign-in-form">
            {error && (
              <div className="login-error text-danger bg-red-light p-sm mb-md rounded text-sm font-medium border border-danger">
                {error}
              </div>
            )}

            <GoogleAuthButton onError={setError} disabled={isSubmitting} />

            <div className="divider-container" style={{ marginTop: '16px' }}>
              <span className="divider-line"></span>
              <span className="divider-text">or</span>
              <span className="divider-line"></span>
            </div>
            
            <div className="form-group">
              <input 
                type="text" 
                className="form-control-outline" 
                placeholder="Full Name" 
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                required 
              />
            </div>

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

            <button type="submit" className="btn-sign-in" style={{ marginTop: '16px' }} disabled={isSubmitting}>
              {isSubmitting ? 'Signing up...' : 'Sign up'}
            </button>
          </form>
        </div>

        <div className="create-account-container">
          Already have an account? <Link to="/login" className="create-account-link">Sign in</Link>
        </div>
      </div>
    </div>
  );
};
