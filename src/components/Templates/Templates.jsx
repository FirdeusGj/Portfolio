import React from "react";
import { templatesData } from "../Data/TemplatesData";
import Frame from "../Ui/Frame";
import Words from "../Ui/Words";
import {
  businessEmail,
  showTemplatesLink,
  templatesPrice,
  templatesUrl,
} from "../../config";

export default function Templates() {
  return (
    <section id="templates" className="sec">
      <div className="wrap tpl">
        <div className="sticky">
          <p className="label">03 · baroon, my template business</p>
          <Words parts={["Next.js website", { text: "templates", className: "accent" }]} />
          <p className="lead reveal" style={{ marginTop: "1.5rem" }}>
            Domora and Lumastay. {templatesPrice} each, paid once, no subscription.
            {!showTemplatesLink && " Not on sale yet."}
          </p>
          <p className="muted reveal" style={{ marginTop: "1.25rem", maxWidth: "44ch" }}>
            Both use Next.js, React, TypeScript and Tailwind CSS. Screenshots show
            sample data; downloads contain placeholder images.
          </p>
          {showTemplatesLink && (
            <div className="actions reveal">
              <a className="button" href={templatesUrl}>
                See the templates
              </a>
            </div>
          )}
          <div className="offer reveal">
            <h3>A website like these for your business</h3>
            <p>
              I can set up a website like Domora or Lumastay for your business. Tell
              me what you do and what you need.
            </p>
            <div className="actions">
              <a className="button" href={`mailto:${businessEmail}?subject=Website for my business`}>
                Email {businessEmail}
              </a>
            </div>
          </div>
        </div>

        <div>
          {templatesData.map((t) => (
            <article key={t.id} className="entry">
              <div className="layers">
                <Frame className="back wipe" src={t.cover.src} alt={t.cover.alt} width="1200" height="750" addr={t.name} />
                <Frame className="front" src={t.shots[0].src} alt="" width="1200" height="750" data-speed="-0.08" />
              </div>
              <h3>{t.name}</h3>
              <p className="kind">{t.kind}</p>
              <p>{t.summary}</p>
              <ul className="points">
                {t.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="thumbs">
                {t.shots.map((s) => (
                  <a key={s.src} className="frame" href={s.src} target="_blank" rel="noreferrer">
                    <img src={s.src} alt={s.alt} loading="lazy" />
                  </a>
                ))}
              </div>
              <p className="price">
                <strong>{templatesPrice}</strong> one-time
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
