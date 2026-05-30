const express = require('express');
const Request = require('../models/Request');

const router = express.Router();

// Add blood request
router.post('/add', async (req, res) => {
  try {
    const request = await Request.create(req.body);

    res.status(201).json({
      message: 'Blood request added',
      request
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all requests
router.get('/', async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;