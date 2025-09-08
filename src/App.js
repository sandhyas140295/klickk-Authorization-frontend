import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import api from './api';

function ProtectedRoute({ user, loading, children }) {
  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function Navbar({ user, onLogout }) {
  return (
    <div style={styles.navbar}>
      <Link to="/dashboard" style={styles.logo}>MyApp</Link>
      <div style={styles.navLinks}>
        {user ? (
          <>
            <span style={styles.userEmail}>{user.email}</span>
            <button style={styles.logoutBtn} onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api
      .get('/auth/me')
      .then((res) => {
        if (!cancelled) setUser(res.data.user);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      setUser(null);
    }
  };

  return (
    <BrowserRouter>
      <div style={styles.appWrapper}>
        <Navbar user={user} onLogout={handleLogout} />
        <div style={styles.content}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute user={user} loading={loading}>
                  <Dashboard user={user} />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<div style={styles.notFound}>404 | Page Not Found</div>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}


const styles = {
  appWrapper: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f4f6f9',
    minHeight: '100vh',
  },
  navbar: {
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
    padding: '14px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '18px',
    textDecoration: 'none',
    color: '#ecf0f1',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  link: {
    textDecoration: 'none',
    color: '#ecf0f1',
    fontSize: '15px',
    padding: '6px 12px',
    borderRadius: '6px',
    transition: '0.3s',
  },
  userEmail: {
    fontSize: '14px',
    marginRight: '12px',
    fontStyle: 'italic',
    color: '#bdc3c7',
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    border: 'none',
    color: '#fff',
    padding: '8px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    boxShadow: '0 2px 6px rgba(231, 76, 60, 0.3)',
    transition: '0.3s',
  },
  content: {
    padding: '24px',
    maxWidth: '900px',
    margin: '20px auto',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  loading: {
    padding: '40px',
    textAlign: 'center',
    fontSize: '18px',
    color: '#555',
  },
  notFound: {
    padding: '40px',
    textAlign: 'center',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#e74c3c',
  },
};
