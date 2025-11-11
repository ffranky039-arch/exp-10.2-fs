const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const socketio = require('socket.io');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');
const commentRoutes = require('./routes/comments');

const app = express();
const server = http.createServer(app);
const io = socketio(server, { cors: { origin: '*' } });

app.use(cors());
app.use(bodyParser.json());

// attach io to app so routes can emit
app.set('io', io);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/blogapp';
mongoose.connect(MONGO_URI)
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);

// simple socket handling for joining post rooms
io.on('connection', (socket)=>{
  console.log('Socket connected', socket.id);
  socket.on('joinPost', (postId) => {
    socket.join(`post_${postId}`);
  });
  socket.on('leavePost', (postId) => {
    socket.leave(`post_${postId}`);
  });
  socket.on('disconnect', ()=> {});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log('Server listening on port', PORT));
