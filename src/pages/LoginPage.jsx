import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AUTH_PASSWORD, AUTH_USERNAME } from '../auth/authConfig';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/employees" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('');
    setStatusType('');

    if (!username.trim() || !password) {
      setStatus('Please enter username and password.');
      setStatusType('error');
      return;
    }

    const usernameMatch = username.trim() === AUTH_USERNAME;
    const passwordMatch = password === AUTH_PASSWORD;

    if (usernameMatch && passwordMatch) {
      login(username, password);
      setStatus('Credentials matched. Opening employees…');
      setStatusType('success');
      navigate('/employees');
      return;
    }

    const parts = [];
    if (!usernameMatch) parts.push('username does not match');
    if (!passwordMatch) parts.push('password does not match');
    setStatus(`Login failed: ${parts.join(' and ')}.`);
    setStatusType('error');
  }

  return (
    <div className="login-page">
      <div className="login-card card">
        <h1>HR Management</h1>
        <p className="muted">Sign in to continue</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setStatus('');
              }}
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setStatus('');
              }}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>

          {status && (
            <div className={`alert ${statusType === 'success' ? 'alert-success' : 'alert-error'}`}>
              {status}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block">
            Login
          </button>
        </form>

        <p className="login-hint muted">Demo: username <strong>HR</strong>, password <strong>password</strong></p>
      </div>
    </div>
  );
}
