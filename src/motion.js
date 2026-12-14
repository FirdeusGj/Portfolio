// Scroll motion for the whole page: reveals (.reveal, .wipe, .words) and a
// light parallax on elements with data-speed. It never takes over the scroll.
// Nothing runs when the visitor asks for reduced motion; without it every
// element is simply visible. Returns a cleanup function for useEffect.
export function startMotion() {
  if (typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    return () => {};
  }
  const root = document.documentElement;
  root.classList.add("motion");

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal, .wipe, .words").forEach((el) => io.observe(el));

  const items = [...document.querySelectorAll("[data-speed]")];
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    for (const el of items) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    }
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  return () => {
    io.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (frame) cancelAnimationFrame(frame);
    items.forEach((el) => (el.style.translate = ""));
    root.classList.remove("motion");
  };
}
