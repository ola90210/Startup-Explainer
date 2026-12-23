import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import WorldMap from "../../components/WorldMap";
import { getMap, HEIGHT, WIDTH } from "../../lib/map";
import { getStartups } from "../../lib/startups";

export const metadata = {
  title: "Map",
  description: "Where every startup on Not Made Up is based.",
};

export default function MapPage() {
  const { land, pins } = getMap();
  const startups = getStartups();

  // The same startups as a list, grouped by country, for anyone who'd rather not use the map.
  const byCountry = {};
  for (const s of startups) {
    const country = s.place.split(", ").pop();
    (byCountry[country] ||= []).push(s);
  }
  const countries = Object.keys(byCountry).sort();

  return (
    <section className="intro">
      <SiteHeader />
      <h1>Where they are</h1>
      <p>{startups.length} startups in {countries.length} countries.</p>
      <WorldMap land={land} pins={pins} width={WIDTH} height={HEIGHT} />
      <div className="by-country">
        {countries.map((c) => (
          <div key={c}>
            <h2>{c}</h2>
            <ul>
              {byCountry[c].map((s) => (
                <li key={s.slug}><Link href={`/startups/${s.slug}`}>{s.name}</Link> <span>{s.place.split(", ")[0]}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
