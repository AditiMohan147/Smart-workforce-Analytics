import React, { forwardRef } from 'react';
import './Input.css';

export const Input = forwardRef(({ label, error, helperText, className = '', id, icon, ...props }, ref) => {
  const inputId = id || Math.random().toString(36).substr(2, 9);
  
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input 
          id={inputId} 
          ref={ref} 
          className={`input-field ${error ? 'input-error' : ''} ${icon ? 'has-icon' : ''}`} 
          {...props} 
        />
      </div>
      {error && <p className="input-error-msg">{error}</p>}
      {helperText && !error && <p className="input-helper-msg">{helperText}</p>}
    </div>
  );
});

Input.displayName = 'Input';
