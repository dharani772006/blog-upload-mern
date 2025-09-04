import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const LanguageToggleButton = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  const label = {
    en: "தமிழ் / English",
    ta: "English / தமிழ்",
  };

  return (
    <button
      className="btn btn-outline-primary d-flex align-items-center gap-2"
      onClick={toggleLanguage}
    >
      🌐 {label[language]}
    </button>
  );
};

export default LanguageToggleButton;