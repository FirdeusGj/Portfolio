import React from "react";
import Resume from "../assets/CurrentResume.pdf";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="grid">
          <p className="big">
            <a href="mailto:firdegjepali@gmail.com">firdegjepali@gmail.com</a>
          </p>
          <nav aria-label="Links">
            <a href="https://github.com/FirdeusGj" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={Resume} target="_blank" rel="noreferrer">
              Resume
            </a>
            <a href="https://www.linkedin.com/in/firdeus-gjepali-832869245/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:firdegjepali@gmail.com">Email</a>
          </nav>
        </div>
        <div className="small">
          <p>Copyright © Firdeus Gjepali</p>
        </div>
      </div>
    </footer>
  );
}
