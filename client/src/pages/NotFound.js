import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";

const NotFound = () => {
  const navigate = useNavigate();
  const [secondsLeft, setSecondsLeft] = useState(5);

  // ✅ Access global language context
  const { language, toggleLanguage } = useContext(LanguageContext);

  // ✅ Countdown logic
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    if (secondsLeft === 0) {
      navigate("/posts");
    }

    return () => clearInterval(interval);
  }, [secondsLeft, navigate]);

  // ✅ Language-specific text
  const text = {
    en: {
      title: "404",
      message: "Oops! The page you're looking for doesn't exist.",
      redirect: `Redirecting to posts in ${secondsLeft} seconds...`,
      button: "Go to Posts Now",
      toggle: "தமிழ்",
    },
    ta: {
      title: "404",
      message: "மன்னிக்கவும்! நீங்கள் தேடும் பக்கம் கிடைக்கவில்லை.",
      redirect: `${secondsLeft} விநாடிகளில் பதிவுகளுக்கு மாற்றப்படுகிறோம்...`,
      button: "இப்போது பதிவுகளுக்கு செல்லுங்கள்",
      toggle: "English",
    },
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <img
        src="https://undraw.co/api/illustrations/404.svg"
        alt="Page not found"
        style={{ maxWidth: "400px", marginBottom: "2rem" }}
      />

      <h1 className="display-4 text-danger">{text[language].title}</h1>
      <p className="lead">
        {text[language].message}
        <br />
        {text[language].redirect}
      </p>

      <button className="btn btn-primary mt-3" onClick={() => navigate("/posts")}>
        {text[language].button}
      </button>

      <button className="btn btn-outline-secondary mt-2" onClick={toggleLanguage}>
        {text[language].toggle}
      </button>
    </div>
  );
};

export default NotFound;