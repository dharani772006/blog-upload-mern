import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  const text = {
    en: {
      theme: "Theme",
    },
    ta: {
      theme: "தீம்",
    },
  };

  return (
    <button
      className="btn btn-outline-secondary d-flex align-items-center gap-2"
      onClick={toggleTheme}
    >
      <span className="theme-icon">
        {theme === "light" ? "🌞" : "🌙"}
      </span>
      {text[language].theme}
    </button>
  );
};

export default ThemeToggleButton;