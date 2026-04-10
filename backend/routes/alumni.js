const express  = require('express');
const router   = express.Router();
const Alumni   = require('../models/Alumni');
const protect  = require('../middleware/auth');

// GET ALL
router.get('/', async (req, res) => {
  try {
    const alumni = await Alumni.find().sort({ createdAt: -1 });
    res.json({ count: alumni.length, alumni });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// ADD
router.post('/', protect, async (req, res) => {
  const { name, batch, company, role, email, phone, city } = req.body;
  if (!name || !batch || !company)
    return res.status(400).json({ message: 'Name, batch and company are required.' });
  try {
    const alumni = await Alumni.create({ name, batch, company, role, email, phone, city });
    res.status(201).json({ message: 'Alumni added successfully!', alumni });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// SEARCH
router.get('/search', async (req, res) => {
  const { name, batch, company, city } = req.query;
  const filter = {};
  if (name)    filter.name    = { $regex: name,    $options: 'i' };
  if (batch)   filter.batch   = { $regex: batch,   $options: 'i' };
  if (company) filter.company = { $regex: company, $options: 'i' };
  if (city)    filter.city    = { $regex: city,    $options: 'i' };
  try {
    const alumni = await Alumni.find(filter).sort({ createdAt: -1 });
    res.json({ count: alumni.length, alumni });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// GET ONE
router.get('/:id', async (req, res) => {
  try {
    const alumni = await Alumni.findById(req.params.id);
    if (!alumni) return res.status(404).json({ message: 'Alumni not found.' });
    res.json(alumni);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// UPDATE
router.put('/:id', protect, async (req, res) => {
  try {
    const alumni = await Alumni.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!alumni) return res.status(404).json({ message: 'Alumni not found.' });
    res.json({ message: 'Alumni updated!', alumni });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// DELETE
router.delete('/:id', protect, async (req, res) => {
  try {
    const alumni = await Alumni.findByIdAndDelete(req.params.id);
    if (!alumni) return res.status(404).json({ message: 'Alumni not found.' });
    res.json({ message: 'Alumni deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
