// src/components/LanguageToggle.js
import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import "./LanguageToggle.css";

const LanguageToggle = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  return (
    <button
      onClick={toggleLanguage}
      className="language-toggle"
      data-aos="zoom-in"
      aria-label="Toggle language"
      title={language === "ta" ? "மொழியை மாற்று" : "Switch Language"}
    >
      {language === "ta" ? "தமிழ்" : "English"}
    </button>
  );
};

export default LanguageToggle;