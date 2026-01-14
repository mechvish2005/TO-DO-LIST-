import React, { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Just call onLogin with the credentials (no actual authentication)
    onLogin(email, password);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (resetEmail.trim() === '') {
      alert('Please enter your email address');
      return;
    }
    // Simple forgot password - just show success message
    alert(`Password reset link sent to ${resetEmail}`);
    setShowForgotPassword(false);
    setResetEmail('');
  };

  if (showForgotPassword) {
    return (
      <div style={{ padding: '20px', maxWidth: '300px', margin: '0 auto' }}>
        <h2>Forgot Password</h2>
        <p>Enter your email address and we'll send you a link to reset your password.</p>
        <form onSubmit={handleForgotPassword}>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="email"
              placeholder="Email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
            />
          </div>
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#61dafb', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '10px' }}>
            Send Reset Link
          </button>
          <button 
            type="button" 
            onClick={() => setShowForgotPassword(false)}
            style={{ width: '100%', padding: '10px', backgroundColor: '#ccc', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Back to Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '300px', margin: '0 auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#61dafb', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '10px' }}>
          Login
        </button>
        <div style={{ textAlign: 'center' }}>
          <button 
            type="button" 
            onClick={() => setShowForgotPassword(true)}
            style={{ background: 'none', border: 'none', color: '#61dafb', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Forgot Password?
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;