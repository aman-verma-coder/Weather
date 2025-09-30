// Function to check if the server endpoints are configured
function checkServerEndpoints() {
    if (typeof CONFIG !== 'undefined' && CONFIG.WEATHER_API_ENDPOINT && CONFIG.FORECAST_API_ENDPOINT) {
        console.log('Server endpoints loaded from config.js');
        return true;
    }
    
    console.error('Server endpoints not found in config.js');
    return false;
}

// API key is no longer needed as we're using server endpoints
// let API_KEY = ''; // Removed as we're using server endpoints

// DOM elements
const locationElement = document.getElementById('location');
const dateTimeElement = document.getElementById('date-time');
const temperatureElement = document.getElementById('temperature');
const feelsLikeElement = document.getElementById('feels-like');
const weatherIconElement = document.getElementById('weather-icon');
const weatherDescriptionElement = document.getElementById('weather-description');
const windSpeedElement = document.getElementById('wind-speed');
const humidityElement = document.getElementById('humidity');
const pressureElement = document.getElementById('pressure');
const visibilityElement = document.getElementById('visibility');
const forecastContainer = document.getElementById('forecast-container');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const loadingScreen = document.getElementById('loading-screen');

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Check if server endpoints are configured
    if (!checkServerEndpoints()) {
        console.error('Failed to initialize weather app: Server endpoints not configured');
        alert('Server configuration not found. Please check your config.js file.');
        return;
    }
    
    console.log('Server endpoints loaded successfully');
    
    // Get user's location when page loads
    getUserLocation();

    // Add event listener for search button
    searchButton.addEventListener('click', () => {
        const city = searchInput.value.trim();
        if (city) {
            getWeatherByCity(city);
        }
    });

    // Add event listener for Enter key in search input
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = searchInput.value.trim();
            if (city) {
                getWeatherByCity(city);
            }
        }
    });
});

// Function to get user's location using Geolocation API
function getUserLocation() {
    showLoading();

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoordinates(latitude, longitude);
            },
            (error) => {
                hideLoading();
                alert(`Error getting location: ${error.message}. Using default location.`);
                getWeatherByCity('London'); // Default city if geolocation fails
            }
        );
    } else {
        hideLoading();
        alert('Geolocation is not supported by your browser. Using default location.');
        getWeatherByCity('London'); // Default city if geolocation is not supported
    }
}

// Function to get weather data by coordinates
async function getWeatherByCoordinates(latitude, longitude) {
    try {
        // Get current weather data using our server endpoint
        const currentWeatherResponse = await fetch(
            `${CONFIG.WEATHER_API_ENDPOINT}?lat=${latitude}&lon=${longitude}`
        );

        if (!currentWeatherResponse.ok) {
            throw new Error('Failed to fetch current weather data');
        }

        const currentWeatherData = await currentWeatherResponse.json();
        displayCurrentWeather(currentWeatherData);

        // Get forecast data
        const forecastResponse = await fetch(
            `${CONFIG.FORECAST_API_ENDPOINT}?lat=${latitude}&lon=${longitude}`
        );

        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data');
        }

        const forecastData = await forecastResponse.json();
        displayForecast(forecastData);

        hideLoading();
    } catch (error) {
        hideLoading();
        alert(`Error fetching weather data: ${error.message}`);
    }
}

// Function to get weather data by city name
async function getWeatherByCity(city) {
    showLoading();
    try {
        // Get current weather data
        const currentWeatherResponse = await fetch(
            `${CONFIG.WEATHER_API_ENDPOINT}?city=${city}`
        );

        if (!currentWeatherResponse.ok) {
            throw new Error('City not found or API error');
        }

        const currentWeatherData = await currentWeatherResponse.json();
        displayCurrentWeather(currentWeatherData);

        // Get forecast data
        const { lat, lon } = currentWeatherData.coord;
        const forecastResponse = await fetch(
            `${CONFIG.FORECAST_API_ENDPOINT}?lat=${lat}&lon=${lon}`
        );

        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data');
        }

        const forecastData = await forecastResponse.json();
        displayForecast(forecastData);

        hideLoading();
    } catch (error) {
        hideLoading();
        alert(`Error fetching weather data: ${error.message}`);
    }
}

// Function to display current weather data
function displayCurrentWeather(data) {
    // Set location
    locationElement.textContent = `${data.name}, ${data.sys.country}`;

    // Set date and time
    const now = new Date();
    dateTimeElement.textContent = now.toLocaleString();

    // Set temperature
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    feelsLikeElement.textContent = `Feels like: ${Math.round(data.main.feels_like)}°C`;

    // Set weather icon and description
    const iconCode = data.weather[0].icon;
    weatherIconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherDescriptionElement.textContent = data.weather[0].description;

    // Set weather details
    windSpeedElement.textContent = `${data.wind.speed} m/s`;
    humidityElement.textContent = `${data.main.humidity}%`;
    pressureElement.textContent = `${data.main.pressure} hPa`;

    // Set visibility (convert from meters to kilometers)
    const visibilityKm = (data.visibility / 1000).toFixed(1);
    visibilityElement.textContent = `${visibilityKm} km`;
}

// Function to display forecast data
function displayForecast(data) {
    // Clear previous forecast
    forecastContainer.innerHTML = '';

    // Get forecast for next 5 days (at 12:00)
    const forecastData = data.list.filter(item => item.dt_txt.includes('12:00:00'));

    // Create forecast items (limit to 5 days)
    forecastData.slice(0, 5).forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toLocaleDateString('en-US', { weekday: 'short' });
        const temp = Math.round(item.main.temp);
        const iconCode = item.weather[0].icon;
        const description = item.weather[0].description;

        const forecastItem = document.createElement('div');
        forecastItem.classList.add('forecast-item');
        forecastItem.innerHTML = `
            <h3>${day}</h3>
            <img src="https://openweathermap.org/img/wn/${iconCode}.png" alt="${description}">
            <p>${temp}°C</p>
            <p>${description}</p>
        `;

        forecastContainer.appendChild(forecastItem);
    });
}

// Function to show loading screen
function showLoading() {
    loadingScreen.style.display = 'flex';
}

// Function to hide loading screen
function hideLoading() {
    loadingScreen.style.display = 'none';
}