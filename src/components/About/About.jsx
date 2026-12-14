import React from "react";
import { languagesData } from "../Data/LanguagesData";

export default function About() {
  return (
    <section id="about" className="section wrap columns">
      <div>
        <h2>About me</h2>
        <p>
          My name is Firdeus Gjepali, a frontend developer with a deep passion
          for building responsive web applications.
        </p>
        <p>
          Ever since I was 11 years old, I wanted to work in this field, after my
          school introduced me to Scratch, a programming tool with which I
          created a small game. I started a regular learning journey in 2021.
          My focus is frontend development, and I am committed to continuous
          growth and to learning more programming languages.
        </p>
      </div>
      <div>
        <h2>Technology stack</h2>
        <ul className="stack">
          {languagesData.map((elem) => (
            <li key={elem.id}>
              <img src={elem.languageImage} alt="" loading="lazy" />
              {elem.languageName}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
