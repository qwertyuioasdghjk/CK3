import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setToken('dummy-token');
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-header">
        <div className="logo-icon" style={{ width: 40, height: 40, borderRadius: 10 }}>
          <div style={{ height: 20 }}></div>
          <div style={{ height: 20 }}></div>
        </div>
        <div className="logo-text" style={{ fontSize: 28 }}>Dashstack</div>
      </div>
      
      <div className="auth-card">
        <h2 className="auth-title">Sign In</h2>
        <p className="auth-subtitle">Enter your email and password to sign in!</p>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email*</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="mail@simmmple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password*</label>
            <div className="password-input-wrapper">
              <input 
                type={showPassword ? "text" : "password"} 
                className="form-control" 
                placeholder="Min. 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <button 
                type="button" 
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 5C5.63636 5 2 12 2 12C2 12 5.63636 19 12 19C18.3636 19 22 12 22 12C22 12 18.3636 5 12 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
          
          <div className="auth-options">
            <label className="checkbox-wrapper">
              <input type="checkbox" />
              <span className="checkbox-label">Keep me logged in</span>
            </label>
            <a href="#">Forgot password?</a>
          </div>
          
          <button type="submit" className="btn btn-auth">Sign In</button>
        </form>
        
        <div className="auth-footer">
          <p>
            Not registered yet? <a href="/register">Create an Account</a>
          </p>
        </div>
      </div>
      
      <div className="page-footer">
        <a href="#">Terms of Use</a>
        <a href="#">Privacy Policy</a>
      </div>
    </div>
  );
}

export default Login;
