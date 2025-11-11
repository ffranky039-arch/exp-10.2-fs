# Blog Platform (Full-stack)

## Overview
This is a sample multi-user blog platform with:
- User signup / login (JWT)
- User profiles
- Posts (create / read / update / delete)
- Comments on posts
- Real-time comment updates using Socket.IO
- Backend: Node.js + Express + Mongoose (MongoDB)
- Frontend: React

## Quick setup

### Backend
1. Ensure MongoDB is running locally (mongodb://localhost:27017/blogapp) or set MONGO_URI.
2. From the backend folder:
```
cd backend
npm install
npm run dev   # or npm start
```
Server runs on http://localhost:5000

### Frontend
1. From the frontend folder:
```
cd frontend
npm install
npm start
```
Frontend runs on http://localhost:3000

## Notes
- JWT secret default is 'secret' — set JWT_SECRET in env for production.
- The frontend uses React with simple routing and socket.io-client for real-time comments.
- This is a minimal implementation for learning — expand and harden before production use.
