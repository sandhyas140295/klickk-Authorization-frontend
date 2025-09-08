import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setError('');
  };

  const validate = () => {
    const { email, password, confirmPassword } = form;
    if (!email || !password || !confirmPassword) return 'All fields are required.';
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Please enter a valid email.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    if (password !== confirmPassword) return 'Passwords do not match.';
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', { email: form.email.trim().toLowerCase(), password: form.password });
      navigate('/login', { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.error || 'Registration failed. Try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Create account</h2>
      {error && <div className="error-msg">{error}</div>}
      <form onSubmit={onSubmit} className="register-form">
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            required
            placeholder="you@example.com"
          />
        </div>

        <div className="form-group">
          <label>Password (min 6)</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            required
            minLength={6}
            placeholder="Enter password"
          />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={onChange}
            required
            minLength={6}
            placeholder="Confirm password"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="login-link">
        Already have an account? <Link to="/login">Login</Link>
      </p>

      <style>{`
        .register-container {
          max-width: 400px;
          margin: 60px auto;
          padding: 32px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          font-family: Arial, sans-serif;
        }
        .register-title {
          margin-bottom: 20px;
          font-size: 24px;
          text-align: center;
          color: #333;
        }
        .error-msg {
          background: #ffe0e0;
          color: #b00020;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 16px;
          font-size: 14px;
        }
        .register-form .form-group {
          margin-bottom: 18px;
        }
        .register-form label {
          display: block;
          margin-bottom: 6px;
          font-weight: 600;
          color: #444;
        }
        .register-form input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .register-form input:focus {
          border-color: #4a90e2;
          outline: none;
          box-shadow: 0 0 6px rgba(74,144,226,0.3);
        }
        .btn-primary {
          width: 100%;
          background: #4a90e2;
          color: #fff;
          border: none;
          padding: 12px;
          font-size: 16px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .btn-primary:hover {
          background: #357ab7;
        }
        .btn-primary:disabled {
          background: #a0c4f5;
          cursor: not-allowed;
        }
        .login-link {
          margin-top: 16px;
          text-align: center;
          font-size: 14px;
        }
        .login-link a {
          color: #4a90e2;
          font-weight: 600;
          text-decoration: none;
        }
        .login-link a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
