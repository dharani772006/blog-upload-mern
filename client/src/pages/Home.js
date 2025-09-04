// src/pages/Home.js
import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import "./Home.css";

const Home = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    en: {
      heading: "Welcome to My Portfolio",
      subheading: "Crafting modern, bilingual web experiences",
      button: "Explore Projects",
    },
    ta: {
      heading: "என் போர்ட்ஃபோலியோவுக்கு வரவேற்கிறேன்",
      subheading: "நவீன, இருமொழி வலை அனுபவங்களை உருவாக்குகிறேன்",
      button: "திட்டங்களை பார்வையிடு",
    },
  };

  const { heading, subheading, button } = content[language];

  return (
    <section className="home-section" id="home">
      <div className="home-content" data-aos="fade-up">
        <h1>{heading}</h1>
        <p>{subheading}</p>
        <a href="#projects" className="home-btn" data-aos="zoom-in">
          {button}
        </a>
      </div>
    </section>
  );
};

export default Home;