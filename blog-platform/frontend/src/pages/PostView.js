import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export default function PostView({ postId, navigate, user }){
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const socketRef = useRef();

  useEffect(()=>{
    const fetchPost = async ()=>{
      const res = await fetch(`${API}/posts/${postId}`);
      const data = await res.json();
      setPost(data);
    };
    const fetchComments = async ()=>{
      const res = await fetch(`${API}/comments/post/${postId}`);
      const data = await res.json();
      setComments(data);
    };
    fetchPost();
    fetchComments();

    // setup socket
    socketRef.current = io(SOCKET_URL);
    socketRef.current.emit('joinPost', postId);
    socketRef.current.on('newComment', (c)=> setComments(prev => [...prev, c]));

    return ()=> {
      socketRef.current.emit('leavePost', postId);
      socketRef.current.disconnect();
    };
  }, [postId]);

  const addComment = async (e) => {
    e.preventDefault();
    if(!user) return navigate('login');
    const token = localStorage.getItem('token');
    const res = await fetch(`${API}/comments`, {
      method: 'POST',
      headers: {'Content-Type':'application/json', 'Authorization': `Bearer ${token}`},
      body: JSON.stringify({ postId, content: text })
    });
    const data = await res.json();
    if(res.ok){
      setText('');
      // comment will arrive via socket; optionally add immediately:
      // setComments(prev => [...prev, data]);
    } else alert(data.message || 'Error');
  };

  return (
    <div>
      <button onClick={()=>navigate('feed')}>Back</button>
      {!post ? <div>Loading...</div> : (
        <div>
          <h2>{post.title}</h2>
          <div>By {post.author?.username} • {new Date(post.createdAt).toLocaleString()}</div>
          <p style={{whiteSpace:'pre-wrap'}}>{post.content}</p>

          <section>
            <h3>Comments</h3>
            <ul>
              {comments.map(c=>(
                <li key={c._id}><strong>{c.author?.username}:</strong> {c.content}</li>
              ))}
            </ul>

            <form onSubmit={addComment}>
              <textarea placeholder="Add a comment..." value={text} onChange={e=>setText(e.target.value)} /><br/>
              <button type="submit">Comment</button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
