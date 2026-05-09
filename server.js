// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const placeRoutes = require('./routes/places');
app.use('/api/places', placeRoutes);

// Static files


// שינוי עמוד הבית ל-home.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'home.html'));
});
app.use(express.static('public'));

// התחברות למסד נתונים והרצת שרת
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ התחברת ל-MongoDB');
  app.listen(PORT, () => console.log(`🚀 שרת רץ על http://localhost:${PORT}`));
}).catch(err => console.error('שגיאה בהתחברות:', err));
