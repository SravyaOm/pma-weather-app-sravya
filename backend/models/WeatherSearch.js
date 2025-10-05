// models/WeatherSearch.js
const mongoose = require('mongoose');

const WeatherSearchSchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
  },
  temperature: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('WeatherSearch', WeatherSearchSchema);