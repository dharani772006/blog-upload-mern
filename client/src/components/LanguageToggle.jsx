// client/src/components/LanguageToggle.jsx

import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import "./LanguageToggle.css";

const LanguageToggle = () => {
  const { lang, setLang } = useContext(LanguageContext);

  return (
    <div className="language-toggle" data-aos="fade-down">
      <button
        className={lang === "en" ? "active" : ""}
        onClick={() => setLang("en")}
      >
        English
      </button>
      <button
        className={lang === "ta" ? "active" : ""}
        onClick={() => setLang("ta")}
      >
        தமிழ்
      </button>
    </div>
  );
};

export default LanguageToggle;