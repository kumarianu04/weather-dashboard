import { motion } from "framer-motion";

function AnimatedBackground({ weather }) {

  if (!weather) return null;

  const type = weather.weather[0].main;

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">

      {/* RAIN EFFECT */}
      {type === "Rain" &&
        [...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-16 bg-blue-200 opacity-40"
            initial={{
              y: -100,
              x: Math.random() * window.innerWidth,
            }}
            animate={{
              y: window.innerHeight + 100,
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
              delay: Math.random(),
            }}
          />
        ))}

      {/* CLEAR WEATHER EFFECT */}
      {type === "Clear" &&
        [...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-yellow-200 rounded-full opacity-30"
            initial={{
              y: Math.random() * window.innerHeight,
              x: Math.random() * window.innerWidth,
            }}
            animate={{
              y: [null, -20, 20],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
          />
        ))}

    </div>
  );
}

export default AnimatedBackground;