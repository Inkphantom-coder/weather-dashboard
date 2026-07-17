const API_KEY = '7be08de354befd31469b94229ebf66dc';

const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const errorElement = document.getElementById('error-message');
const cityNameElement = document.getElementById('city-name');
const temperatureElement = document.getElementById('temperature');
const descriptionElement = document.getElementById('description');
    
    async function getWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    
    try {
        errorElement.textContent = '';
        cityNameElement.textContent = 'Fetching data...';
        temperatureElement.textContent = '';
        descriptionElement.textContent = '';
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        console.error("Full error:", error);  // <-- Check console for this
        cityNameElement.textContent = '';
        temperatureElement.textContent = '';
        descriptionElement.textContent = '';
        errorElement.textContent = 'Error: ' + error.message;
    }
}
    
    try {
        errorElement.textContent = '';
        cityNameElement.textContent = 'Fetching data...';
        temperatureElement.textContent = '';
        descriptionElement.textContent = '';
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        console.error(error);
        cityNameElement.textContent = '';
        temperatureElement.textContent = '';
        descriptionElement.textContent = '';
        errorElement.textContent = error.message;
    }
}

function displayWeather(data) {
    cityNameElement.textContent = data.name;
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    descriptionElement.textContent = data.weather[0].description;
}

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    
    if (city) {
        getWeatherData(city);
    }
});

getWeatherData('London');
