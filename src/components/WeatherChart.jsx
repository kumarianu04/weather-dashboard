import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function WeatherChart({ forecast }) {

  const chartData = forecast.map((item) => ({
    time: new Date(item.dt_txt).getHours() + ":00",
    temp: item.main.temp,
  }));

  return (
    <div className="w-full max-w-6xl h-[350px] mt-10 bg-white/20 backdrop-blur-md rounded-3xl p-5">

      <h2 className="text-3xl font-bold text-white mb-5">
        Temperature Trend
      </h2>

      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={chartData}>
          <XAxis dataKey="time" stroke="white" />
          <YAxis stroke="white" />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="temp"
            stroke="#ffffff"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default WeatherChart;