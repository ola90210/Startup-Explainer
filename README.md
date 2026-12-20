# Not Made Up

Real startups that sound completely made up, explained in two minutes, with sources.

## How it fits together

- `data/` holds one file of facts per startup. This is the content.
- `app/page.js` is the homepage. It makes a card for every file in `data/`.
- `app/startups/[slug]/page.js` is the startup page. One design, reused for every startup.
- `components/Drawings.js` holds the picture for each startup.
- `components/Explorer.js` is the filters and the grid of cards.
- `components/SurpriseButton.js` opens a random startup.
- `components/Face.js` is the mascot and logo.
- `app/motion.css` holds the hover animations.
- `lib/startups.js` reads the data files.
- `app/globals.css` controls how everything looks.

## Run it on your own computer

Install Node.js, open a terminal in this folder, then run:

    npm install
    npm run dev

Open http://localhost:3000 in your browser.

## Rules for facts

- Give every section its sources.
- If a figure can't be found, say so. Never guess.
- If sources disagree, show the disagreement.
