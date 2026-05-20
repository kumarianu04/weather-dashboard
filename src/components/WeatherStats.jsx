function WeatherStats({ weather }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-6xl mt-8">

      <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg text-white text-center hover:scale-105 transition duration-300">
        <h3 className="font-semibold">Humidity</h3>
        <p className="text-2xl mt-2">
          {weather.main.humidity}%
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg text-white text-center hover:scale-105 transition duration-300">
        <h3 className="font-semibold">Wind Speed</h3>
        <p className="text-2xl mt-2">
          {weather.wind.speed} m/s
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg text-white text-center hover:scale-105 transition duration-300">
        <h3 className="font-semibold">Pressure</h3>
        <p className="text-2xl mt-2">
          {weather.main.pressure}
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg text-white text-center hover:scale-105 transition duration-300">
        <h3 className="font-semibold">Feels Like</h3>
        <p className="text-2xl mt-2">
          {Math.round(weather.main.feels_like)}°C
        </p>
      </div>

      <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl text-white text-center border border-white/20">

  <h3 className="font-semibold">
    Sunrise
  </h3>

  <p className="text-lg mt-2">
    {new Date(
      weather.sys.sunrise * 1000
    ).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}
  </p>

</div>

<div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl text-white text-center border border-white/20">

  <h3 className="font-semibold">
    Sunset
  </h3>

  <p className="text-lg mt-2">
    {new Date(
      weather.sys.sunset * 1000
    ).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}
  </p>

</div>

    </div>
  );
}

export default WeatherStats;