import fs from "node:fs";
import path from "node:path";

const folder = path.join(process.cwd(), "data");

// Reads every file in /data, so adding a startup only means adding a file.
export function getStartups() {
  return fs
    .readdirSync(folder)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => ({
      slug: name.replace(".json", ""),
      ...JSON.parse(fs.readFileSync(path.join(folder, name), "utf8")),
    }));
}

export function getStartup(slug) {
  return getStartups().find((startup) => startup.slug === slug);
}

// Each startup has its own colours, which the stylesheet picks up.
export function themeOf(startup) {
  const { main, soft, softDark, accent, accentDark } = startup.theme;
  return {
    "--main": main,
    "--soft": `light-dark(${soft}, ${softDark})`,
    "--accent": `light-dark(${accent}, ${accentDark})`,
    "--accent-solid": accent,
  };
}
