// Simple Express server to handle API requests
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Get API key from .env file
const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
  console.error('API key not found in .env file');
  process.exit(1);
}

// Proxy endpoint for weather data
app.get('/api/weather', async (req, res) => {
  try {
    const { lat, lon, city } = req.query;
    let url;

    if (lat && lon) {
      // Get weather by coordinates
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    } else if (city) {
      // Get weather by city name
      url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    } else {
      return res.status(400).json({ error: 'Missing parameters' });
    }

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

// Proxy endpoint for forecast data
app.get('/api/forecast', async (req, res) => {
  try {
    const { lat, lon, city } = req.query;
    let url;

    if (lat && lon) {
      // Get forecast by coordinates
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    } else if (city) {
      // Get forecast by city name
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    } else {
      return res.status(400).json({ error: 'Missing parameters' });
    }

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching forecast data:', error);
    res.status(500).json({ error: 'Failed to fetch forecast data' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});