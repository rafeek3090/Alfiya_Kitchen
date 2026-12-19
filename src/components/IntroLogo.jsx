import { useLayoutEffect, useRef, useState } from "react";
import "./IntroLogo.css";

/* Put <NavLogo /> in your navbar and <IntroLogo /> once in App.jsx. */
export function NavLogo() {
  return (
    <span className="nav-logo">
      <span className="nav-logo-mark" id="nav-mark">
        <img src="/logo/ring.svg" alt="" />
        <img src="/logo/mark.svg" alt="" />
      </span>
      <img className="nav-logo-name" id="nav-name" src="/logo/name.svg" alt="Alfiya Kitchen" />
    </span>
  );
}

export default function IntroLogo() {
  const [done, setDone] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const overlay = useRef(null);
  const mark = useRef(null);
  const name = useRef(null);

  useLayoutEffect(() => {
    if (done) return;
    const root = document.documentElement;
    root.classList.add("intro-playing");
    let flights = [];

    // after the 2 second ring spin, fly into the navbar
    const timer = setTimeout(() => {
      const moves = [[mark.current, "nav-mark"], [name.current, "nav-name"]];
      const options = { duration: 900, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" };

      flights = moves.flatMap(([el, id]) => {
        const target = document.getElementById(id);
        if (!target) return [];
        const from = el.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        const move = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`;
        return el.animate([{ transform: "none" }, { transform: move }], options);
      });
      const fade = overlay.current.animate(
        [{ backgroundColor: "#F5EBDD" }, { backgroundColor: "rgba(245,235,221,0)" }],
        options
      );
      flights.push(fade);
      fade.onfinish = () => {
        root.classList.remove("intro-playing");
        setDone(true);
      };
    }, 2000);

    return () => {
      clearTimeout(timer);
      flights.forEach((f) => f.cancel());
      root.classList.remove("intro-playing");
    };
  }, [done]);

  if (done) return null;

  return (
    <div className="intro" ref={overlay} aria-hidden="true">
      <div className="intro-mark" ref={mark}>
        <div className="intro-pop">
          <img className="intro-ring" src="/logo/ring.svg" alt="" />
          <img src="/logo/mark.svg" alt="" />
        </div>
      </div>
      <div className="intro-name" ref={name}>
        <img src="/logo/name.svg" alt="" />
      </div>
    </div>
  );
}
