
import React, { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        username,
        password,
      });
      onLogin(res.data.token);
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to right, #0f68a9, #1aa573)' }}>
      <form onSubmit={handleSubmit} className="login-container" style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '1.5rem', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)', padding: '2.5rem 2rem 1.5rem 2rem', maxWidth: 350, width: '100%', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        <div className="login-title" style={{ fontSize: '1.3rem', fontWeight: 700, textAlign: 'center', marginBottom: '0.5rem', color: '#222' }}>Employee Management System</div>
        <div className="section-heading" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.2rem', color: '#222', textAlign: 'left' }}>Sign in</div>
        <div className="section-subtext" style={{ fontSize: '0.95rem', color: '#555', marginBottom: '0.7rem', textAlign: 'left' }}>Sign in with your username and password</div>
        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <input className="input" style={{ padding: '0.7rem 1rem', borderRadius: '0.7rem', border: '1px solid #d1d5db', fontSize: '1rem', outline: 'none', transition: 'border 0.2s' }} type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
          <input className="input" style={{ padding: '0.7rem 1rem', borderRadius: '0.7rem', border: '1px solid #d1d5db', fontSize: '1rem', outline: 'none', transition: 'border 0.2s' }} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <div className="options" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
          <label className="remember" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember me
          </label>
          <a href="#" className="forgot" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}>Forgot Password?</a>
        </div>
        {error && <div style={{ color: '#e11d48', fontWeight: 600, textAlign: 'center', fontSize: '0.98rem' }}>{error}</div>}
        <button className="login-btn" type="submit" style={{ width: '100%', background: '#111', color: '#fff', fontSize: '1.1rem', fontWeight: 600, border: 'none', borderRadius: '0.7rem', padding: '0.8rem 0', marginTop: '0.2rem', cursor: 'pointer', transition: 'background 0.2s, transform 0.2s' }}>Login</button>
        <div className="footer" style={{ textAlign: 'center', fontSize: '0.98rem', marginTop: '1.2rem', color: '#444' }}>
          Not a member?
          <a href="#" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 600, marginLeft: '0.2rem' }}>Register here!</a>
        </div>
      </form>
    </div>
  );
}
