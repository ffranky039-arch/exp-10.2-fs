import React, { useEffect, useState } from 'react';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Feed({ navigate, user }){
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const fetchPosts = async ()=> {
    const res = await fetch(`${API}/posts`);
    const data = await res.json();
    setPosts(data);
  };

  useEffect(()=>{ fetchPosts(); }, []);

  const create = async (e) => {
    e.preventDefault();
    if(!user) return navigate('login');
    const token = localStorage.getItem('token');
    const res = await fetch(`${API}/posts`, {
      method: 'POST',
      headers: {'Content-Type':'application/json', 'Authorization': `Bearer ${token}`},
      body: JSON.stringify({ title, content })
    });
    const data = await res.json();
    if(res.ok){
      setPosts(prev => [data, ...prev]);
      setTitle(''); setContent('');
    } else alert(data.message || 'Error');
  };

  return (
    <div>
      <h2>Feed</h2>
      <div>
        <form onSubmit={create}>
          <input placeholder="Post title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
          <textarea placeholder="Write something..." value={content} onChange={e=>setContent(e.target.value)} /><br/>
          <button type="submit">Publish</button>
        </form>
      </div>

      <div>
        {posts.map(p=>(
          <div className="post" key={p._id}>
            <h3 style={{cursor:'pointer'}} onClick={()=>navigate('post', p._id)}>{p.title}</h3>
            <div>By {p.author?.username} • {new Date(p.createdAt).toLocaleString()}</div>
            <div style={{marginTop:8}}>{p.content.slice(0,200)}{p.content.length>200?'...':''}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
