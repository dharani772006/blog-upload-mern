// src/components/Navbar.js
import React from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar" data-aos="fade-down">
      <div className="navbar-brand" data-aos="fade-right">
        My Portfolio
      </div>

      <div className="navbar-controls" data-aos="fade-left">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;