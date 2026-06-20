import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Styles/Auth.css';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const passwordRef = useRef(null);

  const isValidPassword = (password) => {
    const pattern = /^(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{8,}$/;
    return pattern.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    if (!username || !password) {
      setMsg('Please fill in both fields');
      return;
    }

    if (!isValidPassword(password)) {
      setMsg('Password must be at least 8 characters, contain one letter and one special character');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        navigate('/login');
      } else {
        setMsg(data.message || 'Signup failed');
      }
    } catch (error) {
      setMsg('Network error. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              passwordRef.current?.focus();
            }
          }}
        />
        <input
          ref={passwordRef}
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Sign Up</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}






