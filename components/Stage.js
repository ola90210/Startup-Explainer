"use client";
import { useEffect, useRef } from "react";

// Wraps a drawing so it can move. A mouse starts it by hovering.
// Phones can't hover, so there it plays for a moment when scrolled into view.
export default function Stage({ children }) {
  const stage = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const element = stage.current;
    let timer;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add("playing");
      clearTimeout(timer);
      timer = setTimeout(() => element.classList.remove("playing"), 3200);
    }, { threshold: 0.8 });
    watcher.observe(element);
    return () => { watcher.disconnect(); clearTimeout(timer); };
  }, []);

  return <div ref={stage} className="stage">{children}</div>;
}
