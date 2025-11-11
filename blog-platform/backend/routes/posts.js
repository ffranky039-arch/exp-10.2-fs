const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// create post
router.post('/', auth, async (req, res) => {
  try {
    const post = new Post({ title: req.body.title, content: req.body.content, author: req.user._id });
    const saved = await post.save();
    res.status(201).json(await saved.populate('author','username'));
  } catch(err){ res.status(400).json({ message: err.message }); }
});

// read all
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).populate('author','username');
    res.json(posts);
  } catch(err){ res.status(500).json({ message: err.message }); }
});

// read one
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author','username');
    if(!post) return res.status(404).json({ message: 'Not found' });
    res.json(post);
  } catch(err){ res.status(500).json({ message: err.message }); }
});

// update
router.put('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if(!post) return res.status(404).json({ message: 'Not found' });
    if(post.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    post.title = req.body.title ?? post.title;
    post.content = req.body.content ?? post.content;
    post.updatedAt = Date.now();
    const saved = await post.save();
    res.json(await saved.populate('author','username'));
  } catch(err){ res.status(400).json({ message: err.message }); }
});

// delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if(!post) return res.status(404).json({ message: 'Not found' });
    if(post.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    await post.remove();
    res.json({ success: true });
  } catch(err){ res.status(500).json({ message: err.message }); }
});

module.exports = router;
