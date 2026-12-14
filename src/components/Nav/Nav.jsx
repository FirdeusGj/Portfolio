import React from "react";
import Logo from "../assets/theLogo.png";

export default function Nav() {
  return (
    <header className="header wrap" id="home">
      <a href="#home" className="logo">
        <img src={Logo} alt="Firdeus Gjepali, home" />
      </a>
      <nav aria-label="Main">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#templates">Templates</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
