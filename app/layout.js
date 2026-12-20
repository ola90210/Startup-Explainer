import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import "./motion.css";

export const metadata = {
  title: { default: "Not Made Up", template: "%s | Not Made Up" },
  description: "Real startups that sound completely made up, explained in two minutes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
