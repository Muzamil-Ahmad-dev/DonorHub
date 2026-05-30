const express = require('express');
const Donor = require('../models/Donor');

const router = express.Router();

// Add donor
router.post('/add', async (req, res) => {
  try {
    const donor = await Donor.create(req.body);

    res.status(201).json({
      message: 'Donor added',
      donor
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all donors
router.get('/', async (req, res) => {
  try {
    const donors = await Donor.find();
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;