import React from "react";
import { projectsData } from "../Data/ProjectsData";

export default function Projects() {
  return (
    <section id="projects" className="section wrap">
      <h2>My projects</h2>
      <div className="cards">
        {projectsData.map((elem) => (
          <article key={elem.id} className="card">
            <img src={elem.image} alt={`${elem.title} screenshot`} loading="lazy" />
            <div className="pad">
              <h3>{elem.title}</h3>
              <p>{elem.description}</p>
              <p className="kind">Made using: {elem.languages.join(", ")}</p>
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
