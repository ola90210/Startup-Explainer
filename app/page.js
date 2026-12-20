import Link from "next/link";
import Drawing from "../components/Drawings";
import { getStartups, themeOf } from "../lib/startups";

export default function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <h1>Startups that sound made up, explained in two minutes</h1>
          <p>What they do, how they could make money and what could kill them. Every section links to its sources.</p>
        </div>
      </section>
      <main className="cards">
        {getStartups().map((s) => (
          <Link key={s.slug} href={`/startups/${s.slug}`} className="card" style={themeOf(s)}>
            <Drawing name={s.slug} label={s.drawingLabel} />
            <h2>{s.name}</h2>
            <p>{s.hook}</p>
            <span>{s.place}</span>
          </Link>
        ))}
      </main>
    </>
  );
}
