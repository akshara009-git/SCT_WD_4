import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaMoon, FaSun, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const stars = Array.from({ length: 25 });

const AnimatedBackground = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">

      {/* Animated Gradient Blobs */}

      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-400 opacity-30 blur-3xl rounded-full floating"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-400 opacity-30 blur-3xl rounded-full floating"></div>

      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-400 opacity-20 blur-3xl rounded-full floating"></div>

      {/* DAY MODE */}

      {theme === "light" && (
        <>
          
          {/* Sun */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              repeat: Infinity,
              duration: 30,
              ease: "linear",
            }}
            className="absolute top-10 right-10 text-yellow-400"
          >
            <FaSun size={80} />
          </motion.div>

          {/* Clouds */}

          <motion.div
            animate={{
              x: [0, 50, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 12,
            }}
            className="absolute top-32 left-20 text-white opacity-70 text-6xl"
          >
            ☁️
          </motion.div>

          <motion.div
            animate={{
              x: [0, -50, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 15,
            }}
            className="absolute top-52 right-32 text-white opacity-60 text-5xl"
          >
            ☁️
          </motion.div>
        </>
      )}

      {/* NIGHT MODE */}

      {theme === "dark" && (
        <>
          
          {/* Moon */}

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute top-10 right-10 text-yellow-200"
          >
            <FaMoon size={70} />
          </motion.div>

          {/* Stars */}

          {stars.map((_, index) => (
            <motion.div
              key={index}
              animate={{
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                repeat: Infinity,
                duration: 2 + Math.random() * 3,
              }}
              className="absolute text-white"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            >
              <FaStar size={8} />
            </motion.div>
          ))}
        </>
      )}
    </div>
  );
};

export default AnimatedBackground;