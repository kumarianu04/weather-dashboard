// function WeatherCard({ weather }) {
//   return (
//     <div className="bg-white shadow-xl rounded-3xl p-6 w-full max-w-md">
//       <h2 className="text-3xl font-bold">
//         {weather.name}
//       </h2>

//       <p className="text-gray-500 mt-1">
//         {weather.weather[0].description}
//       </p>

//       <img
//         src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
//         alt="weather icon"
//         className="w-24 h-24"
//       />

//       <div className="mt-6">
//         <h1 className="text-6xl font-bold">
//           {Math.round(weather.main.temp)}°C
//         </h1>
//       </div>

//       <div className="mt-6 space-y-2 text-gray-700">
//         <p>
//           Feels Like: {Math.round(weather.main.feels_like)}°C
//         </p>

//         <p>
//           Humidity: {weather.main.humidity}%
//         </p>

//         <p>
//           Wind Speed: {weather.wind.speed} m/s
//         </p>
//       </div>
//     </div>
//   );
// }

// export default WeatherCard;

function WeatherCard({ weather }) {
  return (
    <div className="w-full max-w-xl h-auto bg-white/20 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl p-8 text-center text-white">

      <h2 className="text-3xl font-bold">
        {weather.name}
      </h2>

      <p className="text-gray-500 mt-2 capitalize">
        {weather.weather[0].description}
      </p>

      <div className="flex justify-center">
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="weather icon"
          className="w-28 h-28"
        />
      </div>

      <h1 className="text-6xl font-bold">
        {Math.round(weather.main.temp)}°C
      </h1>

      <div className="mt-6 grid grid-cols-1 gap-3 text-gray-700">
        <p>
          Feels Like: {Math.round(weather.main.feels_like)}°C
        </p>

        <p>
          Humidity: {weather.main.humidity}%
        </p>

        <p>
          Wind Speed: {weather.wind.speed} m/s
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;