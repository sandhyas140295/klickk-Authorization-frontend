import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please enter email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/login', {
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      if (res?.data?.user) {
        setUser(res.data.user);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.error || 'Login failed. Check credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>
      {error && <div className="error-msg">{error}</div>}
      <form onSubmit={onSubmit} className="login-form">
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
          <label>Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            required
            placeholder="Enter password"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Logging in…' : 'Login'}
        </button>
      </form>

      <p className="register-link">
        New here? <Link to="/register">Create an account</Link>
      </p>

      <style>{`
        .login-container {
          max-width: 400px;
          margin: 60px auto;
          padding: 32px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          font-family: Arial, sans-serif;
        }
        .login-title {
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
        .login-form .form-group {
          margin-bottom: 18px;
        }
        .login-form label {
          display: block;
          margin-bottom: 6px;
          font-weight: 600;
          color: #444;
        }
        .login-form input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .login-form input:focus {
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
        .register-link {
          margin-top: 16px;
          text-align: center;
          font-size: 14px;
        }
        .register-link a {
          color: #4a90e2;
          font-weight: 600;
          text-decoration: none;
        }
        .register-link a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
