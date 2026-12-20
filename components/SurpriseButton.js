"use client";
import { usePathname, useRouter } from "next/navigation";

// Opens a random startup, never the one you're already reading.
export default function SurpriseButton({ slugs }) {
  const router = useRouter();
  const path = usePathname();

  function surprise() {
    const others = slugs.filter((slug) => !path.endsWith(`/${slug}`));
    router.push(`/startups/${others[Math.floor(Math.random() * others.length)]}`);
  }

  return <button type="button" className="surprise" onClick={surprise}>Surprise me</button>;
}
