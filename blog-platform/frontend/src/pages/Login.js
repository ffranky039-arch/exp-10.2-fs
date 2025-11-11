import React, { useState } from 'react';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Login({ onLogin }){
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ emailOrUsername, password })
      });
      const data = await res.json();
      if(!res.ok) return setErr(data.message || 'Login failed');
      onLogin(data.user, data.token);
    } catch(err){ setErr('Network error'); }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email or username" value={emailOrUsername} onChange={e=>setEmailOrUsername(e.target.value)} /><br/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
        <button type="submit">Login</button>
      </form>
      {err && <div style={{color:'red'}}>{err}</div>}
    </div>
  );
}
