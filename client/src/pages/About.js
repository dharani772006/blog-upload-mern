// src/pages/About.js
import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import "./About.css";

const About = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    en: {
      title: "About Me",
      description:
        "I'm a full-stack MERN developer passionate about building secure, bilingual, and visually polished web applications. I love solving real-world problems with elegant code and delightful UX.",
    },
    ta: {
      title: "என்னைப் பற்றி",
      description:
        "நான் ஒரு முழு ஸ்டாக் MERN டெவலப்பர். பாதுகாப்பான, இருமொழி மற்றும் அழகான வலை பயன்பாடுகளை உருவாக்கும் ஆர்வம் கொண்டவன். நேர்மையான குறியீடு மற்றும் சிறந்த பயனர் அனுபவத்துடன் உண்மையான பிரச்சனைகளைத் தீர்க்க விரும்புகிறேன்.",
    },
  };

  const { title, description } = content[language];

  return (
    <section className="about-section" id="about">
      <div className="about-content" data-aos="fade-up">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </section>
  );
};

export default About;