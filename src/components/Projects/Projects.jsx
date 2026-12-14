import React from "react";
import { projectsData } from "../Data/ProjectsData";
import Frame from "../Ui/Frame";
import Words from "../Ui/Words";

const two = (n) => String(n).padStart(2, "0");

export default function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">02 · Work</p>
          <Words parts={["My projects"]} />
        </div>
        {projectsData.map((elem, n) => (
          <article key={elem.id} className="work">
            <div className="media">
              <span className="num" aria-hidden="true" data-speed="0.12">
                {two(n + 1)}
              </span>
              <a href={elem.link} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="frame-link">
                <Frame
                  className="hov wipe"
                  src={elem.image}
                  alt={`${elem.title} screenshot`}
                  width={elem.width}
                  height={elem.height}
                  addr={elem.title}
                  data-speed="-0.04"
                />
              </a>
            </div>
            <div className="reveal">
              <span className="idx">
                {two(n + 1)} / {two(projectsData.length)}
              </span>
              <h3>{elem.title}</h3>
              <p>{elem.description}</p>
              <p className="made">Made using:</p>
              <ul className="chips">
                {elem.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <div className="actions">
                <a className="button" href={elem.link} target="_blank" rel="noreferrer">
                  Live site
                </a>
                <a className="button secondary" href={elem.githubLink} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
