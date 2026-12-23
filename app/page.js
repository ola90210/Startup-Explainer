import Link from "next/link";
import Explorer from "../components/Explorer";
import Face from "../components/Face";
import SiteHeader from "../components/SiteHeader";
import { getStartups, themeOf } from "../lib/startups";

export default function Home() {
  const startups = getStartups().map((s) => ({
    slug: s.slug, name: s.name, hook: s.hook, place: s.place,
    topics: s.topics, drawingLabel: s.drawingLabel, style: themeOf(s),
  }));
  return (
    <>
      <section className="intro">
        <SiteHeader />
        <div className="hero">
          <div>
            <h1>Real startups that sound completely made up</h1>
            <p>What they do, how they could make money and what could kill them. Each one takes about two minutes, with sources.</p>
            <div className="hero-links">
              <Link href="/game" className="play">Play Real or Made Up?</Link>
              <Link href="/map" className="play map-link">See them on a map</Link>
            </div>
          </div>
          <Face follow />
        </div>
      </section>
      <Explorer startups={startups} />
    </>
  );
}
