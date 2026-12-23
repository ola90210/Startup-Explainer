"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// The clickable map. Tap a pin to see the startups in that city.
export default function WorldMap({ land, pins, width, height }) {
  const [open, setOpen] = useState(null);
  const chosen = pins.find((p) => p.id === open);

  // On small screens the whole map shrinks, so the pins are scaled back up to stay easy to tap.
  const svg = useRef(null);
  const [grow, setGrow] = useState(1);
  useEffect(() => {
    const resize = () => setGrow(Math.max(1, (0.5 * width) / svg.current.clientWidth));
    resize();
    const watch = new ResizeObserver(resize);
    watch.observe(svg.current);
    return () => watch.disconnect();
  }, [width]);

  return (
    <div className="world">
      <svg ref={svg} viewBox={`0 0 ${width} ${height}`} role="group" aria-label="World map of the startups">
        <path d={land} className="land" />
        {pins.filter((p) => p.moved).map((p) => (
          <g key={`real-${p.id}`} className="pin-real">
            <path d={`M${p.realX} ${p.realY}L${p.x} ${p.y}`} />
            <circle cx={p.realX} cy={p.realY} r={2.5} />
          </g>
        ))}
        {pins.map((p) => {
          const many = p.startups.length > 1;
          const label = `${p.label}: ${p.startups.map((s) => s.name).join(", ")}`;
          return (
            <g
              key={p.id}
              className={`pin ${open === p.id ? "on" : ""}`}
              transform={`translate(${p.x} ${p.y}) scale(${grow})`}
              role="button"
              tabIndex={0}
              aria-label={label}
              aria-pressed={open === p.id}
              onClick={() => setOpen(open === p.id ? null : p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(open === p.id ? null : p.id); }
              }}
            >
              <title>{label}</title>
              <circle r={p.r + 8} className="pin-hit" />
              <g className="pin-dot">
                <circle r={p.r} style={many ? undefined : { fill: p.startups[0].style["--main"] }} />
                {many && <text textAnchor="middle" dy="5">{p.startups.length}</text>}
              </g>
            </g>
          );
        })}
      </svg>

      <div className="world-panel" aria-live="polite">
        {chosen ? (
          <>
            <p className="world-place">{chosen.label}</p>
            <div className="world-cards">
              {chosen.startups.map((s) => (
                <Link key={s.slug} href={`/startups/${s.slug}`} className="world-card" style={s.style}>
                  <b>{s.name}</b>
                  <span>{s.hook}</span>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="world-place">Tap a pin to see who&rsquo;s there. Numbers mean a few startups are close together.</p>
        )}
      </div>
    </div>
  );
}
