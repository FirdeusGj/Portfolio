import React from "react";

// A heading whose words rise one after another when it scrolls into view
// (see src/motion.js). Pass plain strings, or { text, className } for a
// coloured part: <Words as="h1" parts={["Firdeus", { text: "Gjepali", className: "accent" }]} />
export default function Words({ as: Tag = "h2", parts, className = "", ...rest }) {
  let i = 0;
  const split = (text) =>
    text.split(" ").map((word, n) => (
      <React.Fragment key={n}>
        {n > 0 && " "}
        <span className="w" style={{ "--i": i++ }}>{word}</span>
      </React.Fragment>
    ));
  const label = parts.map((p) => (typeof p === "string" ? p : p.text)).join(" ");
  return (
    <Tag className={`words ${className}`.trim()} aria-label={label} {...rest}>
      {parts.map((p, n) => (
        <React.Fragment key={n}>
          {n > 0 && " "}
          {typeof p === "string" ? (
            <span aria-hidden="true">{split(p)}</span>
          ) : (
            <span className={p.className} aria-hidden="true">{split(p.text)}</span>
          )}
        </React.Fragment>
      ))}
    </Tag>
  );
}
