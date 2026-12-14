import React from "react";
import { templatesData } from "../Data/TemplatesData";
import {
  businessEmail,
  showTemplatesLink,
  templatesPrice,
  templatesUrl,
} from "../../config";

export default function Templates() {
  return (
    <section id="templates" className="section wrap">
      <p className="kind">baroon, my template business</p>
      <h2>Next.js website templates</h2>
      <p className="lead">
        Domora and Lumastay. {templatesPrice} each, paid once, no subscription.
        {!showTemplatesLink && " Not on sale yet."}
      </p>

      <div className="cards">
        {templatesData.map((t) => (
          <article key={t.id} className="card">
            <img src={t.cover.src} alt={t.cover.alt} width="1200" height="750" loading="lazy" />
            <div className="pad">
              <h3>{t.name}</h3>
              <p className="kind">{t.kind}</p>
              <p>{t.summary}</p>
              <ul>
                {t.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="shots">
                {t.shots.map((s) => (
                  <a key={s.src} href={s.src} target="_blank" rel="noreferrer">
                    <img src={s.src} alt={s.alt} loading="lazy" />
                  </a>
                ))}
              </div>
              <p className="price">
                <strong>{templatesPrice}</strong> one-time
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="kind">
        Both use Next.js, React, TypeScript and Tailwind CSS. Screenshots show
        sample data; downloads contain placeholder images.
      </p>
      {showTemplatesLink && (
        <div className="actions">
          <a className="button" href={templatesUrl}>
            See the templates
          </a>
        </div>
      )}

      <div className="offer">
        <h3>A website like these for your business</h3>
        <p>
          I can set up a website like Domora or Lumastay for your business. Tell
          me what you do and what you need.
        </p>
        <div className="actions">
          <a
            className="button"
            href={`mailto:${businessEmail}?subject=Website for my business`}
          >
            Email {businessEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
