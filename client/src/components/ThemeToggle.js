// src/components/ThemeToggle.js
import React, { useContext } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  const label =
    language === "ta" ? "தீம் மாற்று" : "Toggle theme";

  return (
    <button
      onClick={toggleTheme}
      className={`toggle-btn ${theme}`}
      data-aos="zoom-in"
      aria-label={label}
      title={label}
    >
      {theme === "light" ? <FaMoon /> : <FaSun />}
    </button>
  );
};

export default ThemeToggle;