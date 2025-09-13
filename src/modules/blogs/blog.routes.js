const express = require('express');
const router = express.Router();
const Blog = require('./blog.model');

// POST /api/v1/app/blogs
router.post('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find({ status: 'published' }).sort({ createdAt: -1 });
    res.json({ app: req.appInfo.appName, blogs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;