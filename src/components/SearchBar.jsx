import { useState } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);

    setCity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 w-full max-w-md"
    >
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        // className="flex-1 p-3 rounded-xl border border-gray-300 outline-none"
        className="w-full md:w-[400px] px-5 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-gray-200 outline-none shadow-lg"
      />

      <button
        type="submit"
        //className="bg-blue-600 text-white px-5 rounded-xl hover:bg-blue-700"
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-2xl font-semibold shadow-lg transition duration-300 hover:scale-105"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;