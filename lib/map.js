import fs from "node:fs";
import path from "node:path";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { getStartups, themeOf } from "./startups";

export const WIDTH = 1000;
export const HEIGHT = 500;
const NEAR = 26; // pins closer than this (in map pixels) share one pin

// Draws the world once, when the site is built, so visitors download a finished picture.
export function getMap() {
  const file = path.join(process.cwd(), "node_modules/world-atlas/countries-110m.json");
  const world = JSON.parse(fs.readFileSync(file, "utf8"));
  const countries = feature(world, world.objects.countries);
  countries.features = countries.features.filter((c) => c.properties.name !== "Antarctica");

  const projection = geoNaturalEarth1().fitSize([WIDTH, HEIGHT], countries);
  const land = geoPath(projection)(countries);

  // Each startup becomes a point; points that are very close are grouped into one pin.
  const pins = [];
  for (const s of getStartups()) {
    const [lat, lon] = s.coordinates;
    const [x, y] = projection([lon, lat]);
    const startup = { slug: s.slug, name: s.name, hook: s.hook, place: s.place, style: themeOf(s) };
    const country = s.place.split(", ").pop();
    // Only startups in the same country share a pin, so a number never mixes countries.
    const near = pins.find((p) => p.country === country && Math.hypot(p.x - x, p.y - y) < NEAR);
    if (near) {
      near.startups.push(startup);
      const n = near.startups.length;
      near.x += (x - near.x) / n;
      near.y += (y - near.y) / n;
    } else {
      pins.push({ x, y, country, startups: [startup] });
    }
  }
  // Pins from different countries that would overlap are nudged apart.
  // A thin line then joins each moved pin to its real spot.
  pins.forEach((p) => { p.realX = p.x; p.realY = p.y; p.r = p.startups.length > 1 ? 12 : 8; });
  for (let step = 0; step < 200; step++) {
    for (const a of pins) for (const b of pins) {
      if (a === b) continue;
      const gap = (a.r + b.r) * 1.7;
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.01;
      if (d < gap) {
        const push = (gap - d) / 4;
        a.x -= (dx / d) * push; a.y -= (dy / d) * push;
        b.x += (dx / d) * push; b.y += (dy / d) * push;
      }
    }
  }
  pins.forEach((p, i) => {
    p.id = i;
    p.moved = Math.hypot(p.x - p.realX, p.y - p.realY) > 3;
    // "Austin, Dallas and Houston, United States" rather than repeating the country
    const byCountry = {};
    for (const s of p.startups) {
      const [city, country] = s.place.split(", ");
      (byCountry[country] ||= new Set()).add(city);
    }
    p.label = Object.entries(byCountry)
      .map(([country, cities]) => {
        const list = [...cities];
        const joined = list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0];
        return `${joined}, ${country}`;
      })
      .join(" · ");
  });
  return { land, pins };
}
