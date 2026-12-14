import React from "react";

export default function Nav() {
  return (
    <header className="top" id="home">
      <div className="wrap">
        <a href="#home" className="logo" aria-label="Firdeus Gjepali, home">
          <svg viewBox="0 0 1080 1080" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M540 0 1080 270v540L540 1080 0 810V270ZM540 78 78 309v462l462 231 462-231V309ZM375 225h383v86H489v184h221l-14 87H489v286H375Z"
            />
          </svg>
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#templates">Templates</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
