# Weather Dashboard

A modern, responsive weather application that provides real-time weather data and forecasts using the OpenWeatherMap API.

## Features

- **Current Weather Display**: View current temperature, feels-like temperature, weather conditions, wind speed, humidity, pressure, and visibility
- **5-Day Forecast**: Get a 5-day weather forecast to plan ahead
- **Location-Based Weather**: Automatically detects user location for local weather information
- **City Search**: Search for weather information in any city worldwide
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Secure API Handling**: Uses server-side API calls to protect API keys

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express
- **API**: OpenWeatherMap API
- **Dependencies**: axios, cors, dotenv

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory with your OpenWeatherMap API key:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open your browser and navigate to `http://localhost:3000`

## Usage

- The app will automatically detect your location and display the current weather
- Use the search bar to find weather information for any city
- View the 5-day forecast below the current weather display

## Security Note

This application uses a Node.js server to make API calls, keeping your API key secure and not exposing it in the frontend code.