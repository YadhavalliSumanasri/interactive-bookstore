import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUser } from '../store/slices/authSlice';
import { addToast } from '../store/slices/uiSlice';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { isValidEmail } from '../utils/validators';
import './Auth.css';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Full name is required';
    }
    if (!formData.email.trim() || !isValidEmail(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.password || formData.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    dispatch(
      registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      })
    );

    dispatch(
      addToast({
        message: `Welcome to the Society, ${formData.name}! Your account is active.`,
        type: 'success',
      })
    );

    navigate(redirectTo);
  };

  return (
    <div className="auth-page-container container animate-fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo-badge">🏛️</span>
          <h1 className="auth-title">Create an Account</h1>
          <p className="auth-subtitle">
            Join our fellowship of curious readers, collectors, and bibliophiles.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <Input
            label="Full Name"
            name="name"
            id="reg-name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="e.g. Leo Tolstoy"
            required
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            id="reg-email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="leo@example.com"
            required
          />

          <Input
            label="Password (min 6 characters)"
            type="password"
            name="password"
            id="reg-password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="••••••••"
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            id="reg-confirm-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            placeholder="••••••••"
            required
          />

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Create My Account
          </Button>
        </form>

        <div className="auth-footer-prompt">
          <span>Already have an account? </span>
          <Link to={`/login?redirect=${encodeURIComponent(redirectTo)}`}>
            Sign In Here →
          </Link>
        </div>
      </div>
    </div>
  );
}
