// src/components/ThemeToggle.jsx

import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";
import "./ThemeToggle.css"; // Optional for styling

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  const isDark = theme === "dark";

  const label = language === "ta" 
    ? isDark ? "இருள்" : "ஒளி" 
    : isDark ? "Dark" : "Light";

  return (
    <button className={`theme-toggle ${isDark ? "dark" : "light"}`} onClick={toggleTheme}>
      {label} Mode
    </button>
  );
};

export default ThemeToggle;