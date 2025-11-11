const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// add comment
router.post('/', auth, async (req, res) => {
  try {
    const { postId, content } = req.body;
    if(!postId || !content) return res.status(400).json({ message: 'Missing fields' });
    const post = await Post.findById(postId);
    if(!post) return res.status(404).json({ message: 'Post not found' });
    const comment = new Comment({ content, author: req.user._id, post: postId });
    const saved = await comment.save();
    const populated = await saved.populate('author','username');
    // emit via socket.io to post room
    const io = req.app.get('io');
    io.to(`post_${postId}`).emit('newComment', populated);
    res.status(201).json(populated);
  } catch(err){ res.status(500).json({ message: err.message }); }
});

// get comments for a post
router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).sort({ createdAt: 1 }).populate('author','username');
    res.json(comments);
  } catch(err){ res.status(500).json({ message: err.message }); }
});

// delete comment (author only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if(!comment) return res.status(404).json({ message: 'Not found' });
    if(comment.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    await comment.remove();
    res.json({ success: true });
  } catch(err){ res.status(500).json({ message: err.message }); }
});

module.exports = router;
