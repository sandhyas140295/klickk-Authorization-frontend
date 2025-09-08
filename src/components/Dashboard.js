import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard({ user }) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setErr('');
    api
      .get('/auth/protected')
      .then((res) => {
        if (!mounted) return;
        setMessage(res?.data?.message || '');
      })
      .catch((error) => {
        if (!mounted) return;
        const status = error?.response?.status;
        if (status === 401) {
          setErr('You are not authorized. Please login.');
        } else {
          setErr('Failed to load dashboard message.');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard</h2>
      <p className="welcome-text">
        Welcome, <b>{user?.email}</b>
      </p>

      {loading && <p className="info-text">Loading protected data…</p>}
      {!loading && message && <p className="success-msg">{message}</p>}
      {err && <p className="error-msg">{err}</p>}

      
      <style>{`
        .dashboard-container {
          max-width: 600px;
          margin: 60px auto;
          padding: 32px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          font-family: Arial, sans-serif;
          text-align: center;
        }
        .dashboard-title {
          font-size: 26px;
          margin-bottom: 16px;
          color: #333;
        }
        .welcome-text {
          font-size: 16px;
          margin-bottom: 24px;
          color: #555;
        }
        .info-text {
          font-size: 14px;
          color: #666;
          margin-top: 10px;
        }
        .success-msg {
          background: #e8f8ec;
          color: #2e7d32;
          padding: 10px;
          border-radius: 6px;
          font-size: 14px;
          margin-top: 12px;
        }
        .error-msg {
          background: #ffe0e0;
          color: #b00020;
          padding: 10px;
          border-radius: 6px;
          font-size: 14px;
          margin-top: 12px;
        }
      `}</style>
    </div>
  );
}
