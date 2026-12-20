import { notFound } from "next/navigation";
import Drawing from "../../../components/Drawings";
import SiteHeader from "../../../components/SiteHeader";
import Stage from "../../../components/Stage";
import { getStartup, getStartups, themeOf } from "../../../lib/startups";

export const dynamicParams = false;

export function generateStaticParams() {
  return getStartups().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const s = getStartup((await params).slug);
  return s ? { title: s.name, description: s.hook } : {};
}

function Sources({ links, label = "Sources" }) {
  return (
    <p className="sources">
      {label}:{" "}
      {links.map((link, i) => (
        <span key={link.url}>
          {i > 0 && ", "}
          <a href={link.url}>{link.name}</a>
        </span>
      ))}
    </p>
  );
}

function Bars({ rows }) {
  const max = Math.max(...rows.map((row) => row.value));
  return rows.map((row) => (
    <div className={row.highlight ? "bar highlight" : "bar"} key={row.label}>
      <div><span>{row.label}</span><span>{row.text}</span></div>
      <i style={{ width: `${(row.value / max) * 100}%` }} />
    </div>
  ));
}

// A block is a heading with any mix of paragraphs, bars, points and sources.
function Block({ block }) {
  return (
    <div>
      {block.title && <h2>{block.title}</h2>}
      {block.subtitle && <h3>{block.subtitle}</h3>}
      {block.bars && <Bars rows={block.bars} />}
      {block.text?.map((t) => <p key={t}>{t}</p>)}
      {block.points?.map((p) => (
        <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
      ))}
      {block.sources && <Sources links={block.sources} />}
    </div>
  );
}

function Pair({ section, soft }) {
  return (
    <section className={soft ? "soft" : undefined}>
      <div className="two">{section.blocks.map((b, i) => <Block block={b} key={i} />)}</div>
      {section.sources && <Sources links={section.sources} label={section.sourcesLabel} />}
    </section>
  );
}

export default async function StartupPage({ params }) {
  const s = getStartup((await params).slug);
  if (!s) notFound();
  return (
    <main style={themeOf(s)}>
      <header>
        <SiteHeader />
        <div className="two">
          <div>
            <p className="tag">{s.name} · {s.place} · {s.field}</p>
            <h1>{s.headline}</h1>
            <p>{s.summary}</p>
          </div>
          <Stage><Drawing name={s.slug} label={s.drawingLabel} /></Stage>
        </div>
      </header>

      <section>
        <h2>The facts</h2>
        <dl>
          {s.facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd><b>{f.value}</b>{f.note && <span>{f.note}</span>}</dd></div>
          ))}
        </dl>
        <Sources links={s.factSources} />
      </section>

      <Pair section={s.background} soft />
      <Pair section={s.business} />

      <section className="soft">
        <h2>{s.timeline.title}</h2>
        <ol>
          {s.timeline.events.map((e) => (
            <li key={e.when} className={e.planned ? "planned" : undefined}><b>{e.when}</b>{e.what}</li>
          ))}
        </ol>
        <Sources links={s.timeline.sources} />
      </section>

      <Pair section={s.verdict} />
      {s.rivals && <Pair section={s.rivals} soft />}

      <footer>
        <h2>What you could take from it</h2>
        <div className="lessons">
          {s.lessons.map((l) => <div key={l.title}><h3>{l.title}</h3><p>{l.text}</p></div>)}
        </div>
        <p className="sources">Researched {s.researched}. Independent and not affiliated with {s.name}. {s.disclaimer}</p>
      </footer>
    </main>
  );
}
