import React, { useState } from 'react';
import Feed from './pages/Feed';
import Login from './pages/Login';
import Register from './pages/Register';
import PostView from './pages/PostView';
import Profile from './pages/Profile';

function App(){
  const [route, setRoute] = useState({ name: 'feed', payload: null });
  const [user, setUser] = useState(()=> {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  const navigate = (name, payload) => setRoute({ name, payload });

  const requireAuth = (next) => {
    if(!user) navigate('login');
    else next();
  };

  return (
    <div className="app">
      <header>
        <h1 onClick={()=>navigate('feed')}>Blog Platform</h1>
        <nav>
          {user ? (
            <>
              <button onClick={()=>navigate('profile', user)}>Profile</button>
              <button onClick={()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); navigate('feed'); }}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={()=>navigate('login')}>Login</button>
              <button onClick={()=>navigate('register')}>Register</button>
            </>
          )}
        </nav>
      </header>

      <main>
        {route.name === 'feed' && <Feed navigate={navigate} user={user} />}
        {route.name === 'login' && <Login onLogin={(u, t)=>{ localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(u)); setUser(u); navigate('feed'); }} />}
        {route.name === 'register' && <Register onRegister={(u, t)=>{ localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(u)); setUser(u); navigate('feed'); }} />}
        {route.name === 'post' && <PostView postId={route.payload} navigate={navigate} user={user} />}
        {route.name === 'profile' && <Profile user={route.payload} />}
      </main>
    </div>
  );
}

export default App;
