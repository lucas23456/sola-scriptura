import { BookOpen, ScrollText, Feather } from "lucide-react";
import React, { useEffect, useRef } from "react";

// All layers share a single scroll position. Their endpoints are measured
// from the actual layout, so the composition survives resizing and zoom.
export default function Folio({ children }) {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current;
    const hero = root.querySelector(".hero");
    const text = root.querySelector(".statement");
    const figures = root.querySelector(".figures");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      distance = 0,
      travel = 0,
      small = false,
      width = 0,
      figureCenter = 0;
    const clamp = (n) => Math.min(1, Math.max(0, n));
    function render() {
      frame = 0;
      if (motion.matches) return;
      const top = root.getBoundingClientRect().top;
      const progress = clamp(-top / distance);
      const eased = progress * progress * (3 - 2 * progress);
      x += (tx - x) * 0.095;
      y += (ty - y) * 0.095;
      const px = x * (1 - progress),
        py = y * (1 - progress);
      const mobileRise = clamp((figureCenter + top) / innerHeight) - 0.5;
      const write = (key, val) =>
        root.style.setProperty(key, val.toFixed(2) + "px");
      write(
        "--left-rise",
        small ? mobileRise * 66 : travel * progress + py * 13,
      );
      write(
        "--right-rise",
        small
          ? -mobileRise * 40
          : travel * progress + Math.sin(progress * Math.PI) * 47 - py * 10,
      );
      write("--drift", small ? 0 : (1 - eased) * Math.min(width, 1800) * 0.025);
      write("--side", px * 9);
      write("--title", progress * (small ? 18 : 46));
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.004) schedule();
    }
    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(render);
    }
    function measure() {
      small = innerWidth <= 900;
      width = figures.offsetWidth;
      figureCenter = figures.offsetTop + figures.offsetHeight * 0.5;
      const center = text.offsetTop + text.offsetHeight / 2;
      distance = Math.max(1, center - innerHeight * 0.5);
      travel = center - figures.offsetTop - figures.offsetHeight * 0.47;
      schedule();
    }
    function track(event) {
      if (!pointer.matches || small || motion.matches) return;
      tx = (event.clientX / innerWidth) * 2 - 1;
      ty = (event.clientY / innerHeight) * 2 - 1;
      schedule();
    }
    function reset() {
      tx = ty = 0;
      schedule();
    }
    const observer = new ResizeObserver(measure);
    for (const node of [hero, text, root, figures]) observer.observe(node);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", measure);
    };
  }, []);
  return (
    <div className="folio" ref={host}>
      {children}
      <section className="intro">
        <h2 className="statement reveal">
          <span>
            Читайте <BookOpen aria-hidden="true" /> Писание
          </span>{" "}
          <span>в нескольких переводах,</span>{" "}
          <span>
            изучайте <ScrollText aria-hidden="true" /> слова
          </span>{" "}
          <span>оригинала и сверяйтесь</span>{" "}
          <span>
            с <Feather aria-hidden="true" /> толкованиями.
          </span>{" "}
          <span>Всё это работает</span> <span>без интернета.</span>
        </h2>
        <div className="figures" aria-hidden="true">
          <img
            src={import.meta.env.BASE_URL + "media/law.png"}
            width="712"
            height="1090"
            alt=""
            decoding="async"
          />
          <img
            src={import.meta.env.BASE_URL + "media/evangelist.png"}
            width="800"
            height="606"
            alt=""
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}
