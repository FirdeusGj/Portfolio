import React from "react";
import { languagesData } from "../Data/LanguagesData";
import Words from "../Ui/Words";

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="about">
          <div>
            <p className="label">01 · About</p>
            <Words parts={["About me"]} />
          </div>
          <div className="copy">
            <p className="reveal">
              My name is Firdeus Gjepali, a frontend developer with a deep passion
              for building responsive web applications.
            </p>
            <p className="reveal">
              Ever since I was 11 years old, I wanted to work in this field, after my
              school introduced me to Scratch, a programming tool with which I
              created a small game. I started a regular learning journey in 2021.
              My focus is frontend development, and I am committed to continuous
              growth and to learning more programming languages.
            </p>
          </div>
        </div>
        <h3 className="label stack-title">Technology stack</h3>
        <ul className="tech reveal">
          {languagesData.map((elem) => (
            <li key={elem.id}>
              <img src={elem.languageImage} alt="" width="96" height="96" loading="lazy" />
              {elem.languageName}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
