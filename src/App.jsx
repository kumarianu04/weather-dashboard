import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import WeatherStats from "./components/WeatherStats";
import HourlyForecast from "./components/HourlyForecast";
import WeatherChart from "./components/WeatherChart";
import AQICard from "./components/AQICard";
import AnimatedBackground from "./components/AnimatedBackground";

import {
  fetchWeather,
  fetchForecast,
  fetchWeatherByCoords,
  fetchAQI,
} from "./services/weatherService";

function App() {

  const [weather, setWeather] = useState(null);

  const [forecast, setForecast] = useState([]);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  const [recentSearches, setRecentSearches] = useState([]);

  const [aqi, setAqi] = useState(null);

  // LOAD RECENT SEARCHES
  useEffect(() => {
    const savedSearches =
      JSON.parse(localStorage.getItem("recentSearches")) || [];

    setRecentSearches(savedSearches);
  }, []);

  // SEARCH WEATHER
  const handleSearch = async (city) => {
    try {

      setLoading(true);

      setError("");

      const data = await fetchWeather(city);

      const forecastData = await fetchForecast(city);

      setWeather(data);

      setForecast(forecastData.list.slice(0, 5));

      // AQI
      const aqiData = await fetchAQI(
        data.coord.lat,
        data.coord.lon
      );

      setAqi(aqiData.list[0].main.aqi);

      // RECENT SEARCHES
      setRecentSearches((prev) => {

        const updated = [
          city,
          ...prev.filter(
            (item) =>
              item.toLowerCase() !== city.toLowerCase()
          ),
        ].slice(0, 5);

        localStorage.setItem(
          "recentSearches",
          JSON.stringify(updated)
        );

        return updated;
      });

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };

  // LOCATION WEATHER
  const handleLocationWeather = () => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          setLoading(true);

          const lat = position.coords.latitude;

          const lon = position.coords.longitude;

          const data = await fetchWeatherByCoords(lat, lon);

          setWeather(data);

          const forecastData = await fetchForecast(data.name);

          setForecast(forecastData.list.slice(0, 5));

          // AQI
          const aqiData = await fetchAQI(lat, lon);

          setAqi(aqiData.list[0].main.aqi);

          setError("");

        } catch (err) {

          setError(err.message);

        } finally {

          setLoading(false);

        }
      },

      (error) => {

        console.log(error);

        setError("Location access denied");

      }
    );
  };

  return (

    <div
      className={`min-h-screen flex flex-col items-center px-4 py-8 transition-all duration-700
      ${
        darkMode
          // ? "bg-gradient-to-br from-gray-900 via-black to-gray-800"
          // : weather?.weather[0]?.main === "Clouds"
          // ? "bg-gradient-to-br from-gray-400 to-gray-600"
          // : weather?.weather[0]?.main === "Rain"
          // ? "bg-gradient-to-br from-blue-900 to-gray-800"
          // : weather?.weather[0]?.main === "Clear"
          // ? "bg-gradient-to-br from-sky-400 to-blue-600"
          // : "bg-gradient-to-br from-cyan-400 to-blue-500"
          ? "bg-gradient-to-br from-gray-950 via-slate-900 to-black"
    : weather?.weather[0]?.main === "Clouds"
    ? "bg-gradient-to-br from-slate-500 via-slate-600 to-slate-800"
    : weather?.weather[0]?.main === "Rain"
    ? "bg-gradient-to-br from-slate-700 via-blue-900 to-black"
    : weather?.weather[0]?.main === "Clear"
    ? "bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-700"
    : "bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-700"

      }`}
    >

      {/* ANIMATED BACKGROUND */}
      {/* <AnimatedBackground weather={weather} /> */}

      {/* NAVBAR */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* SEARCH SECTION */}
      <div className="mt-10 w-full max-w-7xl flex flex-col items-center">

        <SearchBar onSearch={handleSearch} />

        {/* RECENT SEARCHES */}
        {recentSearches.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mt-5">

            {recentSearches.map((city, index) => (
              <button
                key={index}
                onClick={() => handleSearch(city)}
                className="bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition"
              >
                {city}
              </button>
            ))}

          </div>
        )}

        {/* LOCATION BUTTON */}
        <button
          onClick={handleLocationWeather}
          className="mt-5 bg-white text-black px-5 py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300"
        >
          Use My Location
        </button>

      </div>

      {/* ERROR */}
      {error && (
        <p className="text-red-500 mt-5 bg-white px-4 py-2 rounded-xl">
          {error}
        </p>
      )}

      {/* LOADER */}
      {loading && <Loader />}

      {/* WEATHER CARD + STATS */}
      {weather && !loading && (
        <>
          <div className="mt-10">
            <WeatherCard weather={weather} />
          </div>

          <WeatherStats weather={weather} />

          {/* AQI */}
          {/* {aqi && <AQICard aqi={aqi} />} */}
          {aqi && (
  <div className="mt-8">
    <AQICard aqi={aqi} />
  </div>
)}
        </>
      )}

      {/* FORECAST */}
      {forecast.length > 0 && (
        <div className="mt-16 w-full max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            Forecast
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

            {forecast.map((item, index) => (
              <ForecastCard
                key={index}
                forecast={item}
              />
            ))}

          </div>

        </div>
      )}

      {/* HOURLY FORECAST */}
      {forecast.length > 0 && (
        <HourlyForecast forecast={forecast} />
      )}

      {/* WEATHER CHART */}
      {/* {forecast.length > 0 && (
        <WeatherChart forecast={forecast} />
      )} */}

    </div>
  );
}

export default App;