import React from "react";
import Resume from "../assets/CurrentResume.pdf";
import Words from "../Ui/Words";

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
    <section className="wrap hero">
      <div>
        <p className="label reveal">Hello, I am</p>
        <Words as="h1" parts={["Firdeus", { text: "Gjepali", className: "accent" }]} />
        <p className="role reveal d3">Frontend Developer</p>
        <div className="actions reveal d4">
          <a className="button down" href="#projects">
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
      </div>
      <dl className="stats reveal d2">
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
