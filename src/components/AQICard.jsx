// function AQICard({ aqi }) {

//   const levels = {
//     1: "Good",
//     2: "Fair",
//     3: "Moderate",
//     4: "Poor",
//     5: "Very Poor",
//   };

//   return (
//     <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 text-white mt-10 text-center w-full max-w-md">

//       <h2 className="text-3xl font-bold">
//         Air Quality Index
//       </h2>

//       <p className="text-5xl font-bold mt-5">
//         {aqi}
//       </p>

//       <p className="text-xl mt-3">
//         {levels[aqi]}
//       </p>

//     </div>
//   );
// }

// export default AQICard;

function AQICard({ aqi }) {

  const levels = {
    1: "Good",
    2: "Fair",
    3: "Moderate",
    4: "Poor",
    5: "Very Poor",
  };

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 text-white mt-10 text-center w-full max-w-md">

      <h2 className="text-3xl font-bold">
        Air Quality Index
      </h2>

      <p className="text-5xl font-bold mt-5">
        {aqi}
      </p>

      <p className="text-xl mt-3">
        {levels[aqi]}
      </p>

    </div>
  );
}

export default AQICard;