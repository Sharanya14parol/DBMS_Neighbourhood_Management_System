//LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Handle form submission
  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token in localStorage
       
        localStorage.setItem('token', data.token);
        localStorage.removeItem('hasVoted');
        // Navigate based on the user's role (0 for Resident, 1 for Admin)
        if (data.role === 1) {  // Admin
          navigate('/admin-home');
        } else if (data.role === 0) {  // Resident
          navigate('/resident-home');
        } else {
          setError('Invalid role. Please contact support.');
        }
      } else {
        setError(data.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again later.');
    }
  };

  // Navigate to the homepage
  const handleReturnHome = () => navigate('/');

  // Clear input fields and navigate to homepage on cancel
  const handleCancelClick = () => {
    setEmail('');
    setPassword('');
    setError('');
    navigate('/');
  };

  return (
    <div className="login-container">
      <header className="header">
        <h2 className="logo">Skyline Heights</h2>
        <button className="home-button" onClick={handleReturnHome}>
          Return to Home Page
        </button>
      </header>

      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <div className="button-group">
            <button type="submit" className="login-button">
              LOGIN
            </button>
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancelClick}
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>

      
    </div>
  );
};

export default Login;