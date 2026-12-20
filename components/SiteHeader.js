import Link from "next/link";
import Face from "./Face";
import SurpriseButton from "./SurpriseButton";
import { getStartups } from "../lib/startups";

export default function SiteHeader() {
  const slugs = getStartups().map((s) => s.slug);
  return (
    <div className="site-header">
      <Link href="/" className="logo"><Face /><span>Not Made Up</span></Link>
      <SurpriseButton slugs={slugs} />
    </div>
  );
}
