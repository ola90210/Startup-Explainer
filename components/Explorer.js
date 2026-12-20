"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Drawing from "./Drawings";
import Stage from "./Stage";

// The filter buttons and the grid of cards.
export default function Explorer({ startups }) {
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(startups.flatMap((s) => s.topics))];
  const matches = (name) => startups.filter((s) => name === "All" || s.topics.includes(name));

  // Remember the filter in the address, so links and the back button keep it.
  useEffect(() => {
    const saved = new URLSearchParams(window.location.search).get("topic");
    if (topics.includes(saved)) setTopic(saved);
  }, []);

  function choose(name) {
    const update = () => flushSync(() => setTopic(name));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !calm) document.startViewTransition(update);
    else update();
    window.history.replaceState(null, "", name === "All" ? "/" : `/?topic=${name}`);
  }

  return (
    <main>
      <div className="filters" role="group" aria-label="Filter by topic">
        {topics.map((name) => (
          <button key={name} type="button" aria-pressed={topic === name} onClick={() => choose(name)}>
            {name} <span>{matches(name).length}</span>
          </button>
        ))}
      </div>
      <div className="cards">
        {matches(topic).map((s) => (
          <Link key={s.slug} href={`/startups/${s.slug}`} className="card" style={{ ...s.style, viewTransitionName: s.slug }}>
            <Stage><Drawing name={s.slug} label={s.drawingLabel} /></Stage>
            <h2>{s.name}</h2>
            <p>{s.hook}</p>
            <span>{s.place}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
