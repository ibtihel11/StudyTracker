const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ dueDate: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const newItem = new Item({
    title: req.body.title,
    type: req.body.type,
    subject: req.body.subject,
    dueDate: req.body.dueDate,
    curriculum: req.body.curriculum
  });

  try {
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// urgent items (due in the next 7 days)
router.get('/urgent', async (req, res) => {
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    try {
        const urgentItems = await Item.find({
            dueDate: { $lte: sevenDaysFromNow },
            status: 'Pending'
        }).sort({ dueDate: 1 });
        
        res.json(urgentItems);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;