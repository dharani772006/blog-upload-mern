// client/src/components/Footer.jsx
import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const { lang } = useContext(LanguageContext);

  const labels = {
    en: {
      copyright: "© 2025 Dharani. All rights reserved.",
      contact: "Contact",
    },
    ta: {
      copyright: "© 2025 தரணி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
      contact: "தொடர்பு",
    },
  };

  const { copyright, contact } = labels[lang];

  return (
    <footer className="footer" data-aos="fade-up">
      <div className="footer-icons">
        <a href="mailto:your@email.com" aria-label="Email">
          <FaEnvelope />
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
      </div>
      <p>{contact}</p>
      <small>{copyright}</small>
    </footer>
  );
};

export default Footer;