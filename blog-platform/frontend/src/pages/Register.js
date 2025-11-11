import React, { useState } from 'react';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Register({ onRegister }){
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ username, email, password, bio })
      });
      const data = await res.json();
      if(!res.ok) return setErr(data.message || 'Registration failed');
      onRegister(data.user, data.token);
    } catch(err){ setErr('Network error'); }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} /><br/>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
        <input placeholder="Bio (optional)" value={bio} onChange={e=>setBio(e.target.value)} /><br/>
        <button type="submit">Register</button>
      </form>
      {err && <div style={{color:'red'}}>{err}</div>}
    </div>
  );
}
