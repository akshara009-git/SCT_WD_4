import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

import { FaSun, FaMoon } from "react-icons/fa";

const ThemeToggle = () => {

  const { theme, toggleTheme } =
    useContext(ThemeContext);

  return (
    <div
      onClick={toggleTheme}
      className="glass flex items-center gap-3 px-5 py-3 rounded-full cursor-pointer border border-white/20"
    >

      <div
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
          theme === "light"
            ? "bg-yellow-200 text-black"
            : ""
        }`}
      >
        <FaSun />

        <span className="font-medium">
          Day
        </span>

      </div>

      <div
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
          theme === "dark"
            ? "bg-blue-900 text-cyan-300"
            : ""
        }`}
      >
        <FaMoon />

        <span className="font-medium">
          Night
        </span>

      </div>

    </div>
  );
};

export default ThemeToggle;