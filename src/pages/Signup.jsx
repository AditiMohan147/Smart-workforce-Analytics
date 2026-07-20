import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

export const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const validatePassword = (pwd) => {
    if (pwd.length < 6 || pwd.length > 8) return 'Password must be between 6 and 8 characters long.';
    if (!/[A-Z]/.test(pwd)) return 'Password must contain at least one uppercase letter.';
    if (!/[a-z]/.test(pwd)) return 'Password must contain at least one lowercase letter.';
    if (!/[0-9]/.test(pwd)) return 'Password must contain at least one number.';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) return 'Password must contain at least one special character.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && password) {
      const pwdError = validatePassword(password);
      if (pwdError) {
        setError(pwdError);
        return;
      }
      setError('');
      
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      if (!users.includes(email)) {
        users.push(email);
        localStorage.setItem('registeredUsers', JSON.stringify(users));
      }
      navigate('/role-selection', { replace: true });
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
            
            <div className="form-group">
              <input 
                type="text" 
                className="form-control-outline" 
                placeholder="Full Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <input 
                type="email" 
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

            <button type="submit" className="btn-sign-in" style={{ marginTop: '16px' }}>
              Sign up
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
