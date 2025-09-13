const express = require('express');
const router = express.Router();

// GET /api/v1/app/master - list all apps
router.get('/', async (req, res) => {
  res.json({ message: 'App Master API is working 🚀' });
});

module.exports = router;