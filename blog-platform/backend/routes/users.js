const express = require('express');
const router = express.Router();
const User = require('../models/User');

// get profile by id
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if(!user) return res.status(404).json({ message: 'Not found' });
    res.json(user);
  } catch(err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
