import Game from "../../components/Game";
import SiteHeader from "../../components/SiteHeader";
import { fakes } from "../../lib/fakes";
import { getStartups } from "../../lib/startups";

export const metadata = {
  title: "Real or Made Up?",
  description: "Ten startup ideas. Some are real companies, some are jokes. Can you tell which?",
};

export default function GamePage() {
  const reals = getStartups().map((s) => ({ slug: s.slug, name: s.name, place: s.place, hook: s.hook }));
  return (
    <section className="intro">
      <SiteHeader />
      <h1>Real or Made Up?</h1>
      <p>Ten startup ideas. Some are real companies on this site, some are jokes. Can you tell which?</p>
      <Game reals={reals} fakes={fakes} />
    </section>
  );
}
