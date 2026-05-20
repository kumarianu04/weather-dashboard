const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// FETCH CURRENT WEATHER
export const fetchWeather = async (city) => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

  return response.json();
};

// FETCH FORECAST
export const fetchForecast = async (city) => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    throw new Error("Forecast not found");
  }

  return response.json();
};

// FETCH WEATHER BY COORDINATES
export const fetchWeatherByCoords = async (lat, lon) => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    throw new Error("Location weather not found");
  }

  return response.json();
};

// FETCH AQI
export const fetchAQI = async (lat, lon) => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("AQI data not found");
  }

  return response.json();
};