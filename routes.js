const express = require('express');
const router = express.Router();
let items = require('./data');

// Create Item
router.post('/items', (req, res) => {
  const newItem = { id: Date.now().toString(), ...req.body };
  items.push(newItem);
  res.status(201).json(newItem);
});

// Get All Items
router.get('/items', (req, res) => {
  res.json(items);
});

// Get Item by ID
router.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
});

// Update Item
router.put('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  items[index] = { ...items[index], ...req.body };
  res.json(items[index]);
});

// Delete Item
router.delete('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  const deleted = items.splice(index, 1);
  res.json(deleted[0]);
});

module.exports = router;