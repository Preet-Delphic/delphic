# Delphic Global — Homepage

React homepage built from the [Delphic Website redesign](https://www.figma.com/design/butYjgkKreqDvFeavHkwXd/Delphic-Website-redesign) Figma file, using assets from `all_assets/`.

## Stack

- React 19 + TypeScript
- Vite
- Plain CSS (design tokens in `src/styles/variables.css`)

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Project structure

- `src/pages/HomePage.tsx` — full homepage layout
- `src/components/` — one component per Figma section (Hero, Mission, People, Experts, etc.)
- `src/assets.ts` — paths to images in `public/assets/` (copied from `all_assets/`)
- `public/assets/` — image files used by the site

## Design notes

- Primary brand color: `#0048a0`
- Display type: Oswald (stand-in for Industrial Gothic / Clash Display from Figma)
- Body type: DM Sans + Poppins for navigation

To swap an image, replace the file in `all_assets/` and run `cp -R all_assets/* public/assets/`, or edit paths in `src/assets.ts`.
