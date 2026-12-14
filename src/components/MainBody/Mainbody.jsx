import React from "react";
import Resume from "../assets/CurrentResume.pdf";

export default function Mainbody() {
  const startDate = new Date(2021, 7, 1);
  const daysCoding = Math.floor((Date.now() - startDate) / (1000 * 3600 * 24));
  const stats = [
    [daysCoding, "Days coding"],
    [321, "GitHub contributions"],
    [16, "GitHub repositories"],
    [6, "Finished projects"],
  ];

  return (
    <section className="section wrap hero">
      <p className="kind">Hello, I am</p>
      <h1>Firdeus Gjepali</h1>
      <p className="lead">Frontend Developer</p>
      <div className="actions">
        <a className="button" href="#projects">
          My projects
        </a>
        <a className="button secondary" href="https://github.com/FirdeusGj" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="button secondary" href={Resume} target="_blank" rel="noreferrer">
          Resume
        </a>
        <a
          className="button secondary"
          href="https://www.linkedin.com/in/firdeus-gjepali-832869245/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
      <dl className="stats">
        {stats.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>+{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
