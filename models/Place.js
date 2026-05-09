const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  username: String,
  rating: Number, // דירוג מ־1 עד 5
  comment: String,
  date: { type: Date, default: Date.now }
});

const placeSchema = new mongoose.Schema({
  name: String,
  category: String,
  accessibility: {
    wheelchair: Boolean,
    signLanguage: Boolean,
    largeText: Boolean,
    accessibleToilet: Boolean, // 🆕 שירותים נגישים
    elevator: Boolean          // 🆕 מעלית נגישה
  },
  issues: [String],
  reviews: [reviewSchema]
});

module.exports = mongoose.model('Place', placeSchema);
