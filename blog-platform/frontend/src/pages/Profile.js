import React, { useEffect, useState } from 'react';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Profile({ user }){
  const [profile, setProfile] = useState(user);

  useEffect(()=>{
    // could fetch fresh profile if needed
  }, []);

  if(!profile) return <div>No profile</div>;
  return (
    <div>
      <h2>{profile.username}</h2>
      <div>{profile.email}</div>
      <p>{profile.bio}</p>
    </div>
  );
}
