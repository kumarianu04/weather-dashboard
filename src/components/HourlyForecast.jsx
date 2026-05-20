function HourlyForecast({ forecast }) {
  return (
    <div className="w-full max-w-6xl mt-10 overflow-x-auto">

      <h2 className="text-3xl font-bold text-white mb-5">
        Hourly Forecast
      </h2>

      <div className="flex gap-4">

        {forecast.slice(0, 8).map((item, index) => (
          <div
            key={index}
            className="min-w-[140px] bg-white/20 backdrop-blur-md rounded-2xl p-4 text-center text-white"
          >

            <p>
              {new Date(item.dt_txt).getHours()}:00
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt="icon"
              className="mx-auto"
            />

            <h3 className="text-2xl font-bold">
              {Math.round(item.main.temp)}°C
            </h3>

          </div>
        ))}

      </div>
    </div>
  );
}

export default HourlyForecast;