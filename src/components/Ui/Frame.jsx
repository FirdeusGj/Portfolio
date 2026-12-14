import React from "react";

// A screenshot in a simple browser window.
export default function Frame({ src, alt, addr, width, height, className = "", lazy = true, ...rest }) {
  return (
    <div className={`frame ${className}`.trim()} {...rest}>
      <div className="bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {addr && <span className="addr">{addr}</span>}
      </div>
      <img src={src} alt={alt} width={width} height={height} loading={lazy ? "lazy" : undefined} />
    </div>
  );
}
