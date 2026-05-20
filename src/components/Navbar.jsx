function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="w-full max-w-7xl mx-auto flex justify-between items-center px-6 py-5 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20">

      <h1 className="text-2xl md:text-4xl font-bold text-white">
        Weather Dashboard
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:scale-105 transition duration-300"
      >
        {darkMode ? "Light" : "Dark"}
      </button>

    </nav>
  );
}

export default Navbar;