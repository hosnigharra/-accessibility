const express = require('express');
const router = express.Router();
const Place = require('../models/Place');

// POST - יצירת מקום חדש
router.post('/', async (req, res) => {
  try {
    const place = new Place(req.body);
    const saved = await place.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🔹 שלב 2: הוספת ביקורת למקום קיים
router.post('/:id/reviews', async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ error: 'מקום לא נמצא' });

    place.reviews.push(req.body);
    await place.save();
    res.status(201).json({ message: 'הביקורת נוספה בהצלחה', place });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }

});
// GET - שליפת כל המקומות
router.get('/', async (req, res) => {
    try {
      const places = await Place.find();
      res.json(places);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  // GET - שליפת מקום בודד לפי ID
router.get('/:id', async (req, res) => {
    try {
      const place = await Place.findById(req.params.id);
      if (!place) return res.status(404).json({ error: 'מקום לא נמצא' });
      res.json(place);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  router.get('/:id/reviews', async (req, res) => {
    try {
      const place = await Place.findById(req.params.id);
      if (!place) return res.status(404).json({ error: 'מקום לא נמצא' });
  
      res.json(place.reviews || []);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  

module.exports = router;
