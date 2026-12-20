import "./globals.css";

export const metadata = {
  title: { default: "Startup Explainer", template: "%s | Startup Explainer" },
  description: "Strange, ambitious startups explained in two minutes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
