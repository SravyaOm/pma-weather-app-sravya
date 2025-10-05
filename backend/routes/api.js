// routes/api.js
const express = require('express');
const axios = require('axios');
const WeatherSearch = require('../models/WeatherSearch');
const router = express.Router();

const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';
const API_KEY = process.env.OPENWEATHER_API_KEY;

// PROXY ROUTE for fetching current weather and forecast
router.get('/weather/:location', async (req, res) => {
  try {
    const { location } = req.params;

    // Fetch current weather
    const currentWeatherPromise = axios.get(`${WEATHER_API_URL}/weather?q=${location}&appid=${API_KEY}&units=metric`);
    
    // Fetch 5-day forecast
    const forecastPromise = axios.get(`${WEATHER_API_URL}/forecast?q=${location}&appid=${API_KEY}&units=metric`);
    
    const [currentWeatherResponse, forecastResponse] = await Promise.all([currentWeatherPromise, forecastPromise]);
    
    res.json({
        current: currentWeatherResponse.data,
        forecast: forecastResponse.data
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Error fetching weather data. Check if the location is valid.' });
  }
});

// --- CRUD Operations for Saved Searches ---

// CREATE: Save a new weather search
router.post('/searches', async (req, res) => {
  try {
    const { location, temperature, description } = req.body;
    const newSearch = new WeatherSearch({ location, temperature, description });
    await newSearch.save();
    res.status(201).json(newSearch);
  } catch (error) {
    res.status(500).json({ message: 'Error saving search.' });
  }
});

// READ: Get all saved searches
router.get('/searches', async (req, res) => {
  try {
    const searches = await WeatherSearch.find().sort({ createdAt: -1 }); // Show newest first
    res.json(searches);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching searches.' });
  }
});

// DELETE: Delete a saved search
router.delete('/searches/:id', async (req, res) => {
  try {
    const deletedSearch = await WeatherSearch.findByIdAndDelete(req.params.id);
    if (!deletedSearch) {
        return res.status(404).json({ message: 'Search not found.' });
    }
    res.json({ message: 'Search deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting search.' });
  }
});

module.exports = router;