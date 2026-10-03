import React, { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      isValid = false,
      id,
      type = 'text',
      className = '',
      required = false,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 6)}`;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className={`input-group ${error ? 'has-error' : ''} ${isValid ? 'has-success' : ''} ${className}`}>
        {label && (
          <label htmlFor={inputId} className="input-label">
            {label}
            {required && <span className="input-required" aria-hidden="true">*</span>}
          </label>
        )}

        <div className="input-wrapper">
          {leftIcon && <span className="input-icon-left">{leftIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            type={type}
            className={`input-field ${leftIcon ? 'with-left-icon' : ''} ${
              rightIcon || isValid || error ? 'with-right-icon' : ''
            }`}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : helperText ? helperId : undefined}
            required={required}
            {...props}
          />
          <div className="input-icon-right">
            {isValid && !error && (
              <span className="icon-success" title="Valid">
                ✓
              </span>
            )}
            {error && (
              <span className="icon-error" title="Error">
                !
              </span>
            )}
            {!error && !isValid && rightIcon && rightIcon}
          </div>
        </div>

        {error ? (
          <p id={errorId} className="input-feedback error-text" role="alert">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="input-feedback helper-text">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
