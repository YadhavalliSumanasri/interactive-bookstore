import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginSuccess,
  loginFailure,
  selectAuthError,
  clearAuthError,
} from '../store/slices/authSlice';
import { addToast } from '../store/slices/uiSlice';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import './Auth.css';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  const authError = useSelector(selectAuthError);

  const [email, setEmail] = useState('jane@example.com');
  const [password, setPassword] = useState('password123');
  const [errors, setErrors] = useState({});

  const handleDemoFill = () => {
    setEmail('jane@example.com');
    setPassword('password123');
    dispatch(clearAuthError());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!email) newErrors.email = 'Email address is required';
    if (!password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Verify user in mock registered list
    const users = JSON.parse(
      localStorage.getItem('athenaeum_registered_users_v1') || '[]'
    );
    let existing = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    // Default demo fallback
    if (!existing && email.trim().toLowerCase() === 'jane@example.com') {
      existing = {
        id: 'usr-1',
        name: 'Jane Austen',
        email: 'jane@example.com',
        password: 'password123',
        memberSince: '2023-08-15',
      };
    }

    if (existing && existing.password === password) {
      dispatch(
        loginSuccess({
          id: existing.id,
          name: existing.name,
          email: existing.email,
          memberSince: existing.memberSince,
        })
      );
      dispatch(
        addToast({
          message: `Welcome back, ${existing.name}!`,
          type: 'success',
        })
      );
      navigate(redirectTo);
    } else {
      dispatch(loginFailure('Invalid email or password. Use demo credentials below.'));
    }
  };

  return (
    <div className="auth-page-container container animate-fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo-badge">📖</span>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to access your library account and orders.</p>
        </div>

        {authError && <div className="auth-alert-box">{authError}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <Input
            label="Email Address"
            type="email"
            id="login-email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              dispatch(clearAuthError());
            }}
            error={errors.email}
            placeholder="reader@example.com"
            required
          />

          <Input
            label="Password"
            type="password"
            id="login-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              dispatch(clearAuthError());
            }}
            error={errors.password}
            placeholder="••••••••"
            required
          />

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Sign In to Athenaeum
          </Button>

          {/* Quick Demo Autofill Helper */}
          <div className="demo-credentials-box">
            <span>💡 <strong>Demo Credentials Provided:</strong></span>
            <code>jane@example.com / password123</code>
            <button
              type="button"
              className="fill-demo-btn"
              onClick={handleDemoFill}
            >
              Fill Demo Info
            </button>
          </div>
        </form>

        <div className="auth-footer-prompt">
          <span>Don't have an account yet? </span>
          <Link to={`/register?redirect=${encodeURIComponent(redirectTo)}`}>
            Register Here →
          </Link>
        </div>
      </div>
    </div>
  );
}
