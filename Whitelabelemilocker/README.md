# White Label EMI Locker

React 19, Vite 6, and Tailwind CSS 4 website using the shared Express and MongoDB backend in `../Backend`. Requires Node.js 22.19 or newer.

## Run locally

From `../Backend`, run `npm install` and `npm run dev`. In a second terminal, run these commands from the website directory:

```sh
npm install
npm run dev
```

Open `http://127.0.0.1:5188`. The Vite server forwards `/api` and `/uploads` to the shared API on the port configured in `../Backend/.env`. To preview the website build, run `npm run build` and `npm start` and open `http://127.0.0.1:5189`.

## Structure

- `src/components/`: 86 separately importable JSX pages named after their pages, including every publicly linked blog article, plus the shared header, footer/mobile navigation, dialogs, and collection components.
- `src/hooks/`: scroll entrances and pointer interactions.
- `src/data/routes.js`: lazy route registry with page titles.
- `src/App.jsx`: routing, shared interactions, and form submission.
- `public/assets/`, `public/cms-media/`: captured public reference styles, images, and fonts.
- `../Backend`: shared API and inquiry integration test.
- `scripts/`: reproducible public reference capture, JSX generation, and browser verification.
- `reference/`: source inventory, page captures, screenshots, and verification reports.

## Verification

```sh
npm --prefix ../Backend test
npm run build
node scripts/verify-browser.mjs
node scripts/compare-pages.mjs
```

Browser scripts currently use Google Chrome's macOS executable; change `executablePath` for another platform. Start the shared API and the website on port `5188` before running browser checks.
