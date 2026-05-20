// function ForecastCard({ forecast }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
//       <p className="font-semibold">
//         {new Date(forecast.dt_txt).toLocaleDateString()}
//       </p>

//       <h2 className="text-2xl font-bold mt-2">
//         {Math.round(forecast.main.temp)}°C
//       </h2>

//       <p className="text-gray-500 mt-2">
//         {forecast.weather[0].main}
//       </p>
//     </div>
//   );
// }

// export default ForecastCard;

function ForecastCard({ forecast }) {
  return (
    <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl p-6 text-center text-white hover:scale-105 transition duration-300">

      <p className="font-semibold text-gray-700">
        {new Date(forecast.dt_txt).toLocaleDateString()}
      </p>

      <div className="flex justify-center mt-2">
        <img
          src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}
          alt="weather icon"
          className="w-20 h-20"
        />
      </div>

      <h2 className="text-3xl font-bold">
        {Math.round(forecast.main.temp)}°C
      </h2>

      <p className="text-gray-500 mt-2">
        {forecast.weather[0].main}
      </p>
    </div>
  );
}

export default ForecastCard;