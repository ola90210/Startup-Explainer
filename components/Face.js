"use client";
import { useEffect, useRef } from "react";

// The mascot: a face that can't quite believe what it's reading.
// With follow on, its eyes track the mouse.
export default function Face({ follow = false }) {
  const face = useRef(null);

  useEffect(() => {
    if (!follow) return;
    function look(event) {
      const box = face.current.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(1, distance / 200) * 5;
      face.current.style.setProperty("--look-x", `${(x / distance) * reach}px`);
      face.current.style.setProperty("--look-y", `${(y / distance) * reach}px`);
    }
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, [follow]);

  return (
    <svg ref={face} className="face" viewBox="0 0 100 100" aria-hidden="true">
      <rect x="4" y="4" width="92" height="92" rx="30" fill="#ff4f2e" />
      <circle cx="32" cy="52" r="14" fill="#fff" />
      <circle cx="68" cy="52" r="14" fill="#fff" />
      <g className="pupils" fill="#23140a">
        <circle cx="32" cy="52" r="7" />
        <circle cx="68" cy="52" r="7" />
      </g>
      <path d="M19 33h24" stroke="#23140a" strokeWidth="7" strokeLinecap="round" />
      <path className="brow" d="M55 25q13-11 26 0" fill="none" stroke="#23140a" strokeWidth="7" strokeLinecap="round" />
      <path d="M40 81q12-6 21-1" fill="none" stroke="#23140a" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
