# Repository Guidelines

## Project Structure & Module Organization

This repository is a small Next.js App Router site for the TheySix SMP launch preview. The public homepage is `src/app/page.tsx`, with document metadata and the shared HTML shell in `src/app/layout.tsx`. `src/app/globals.css` contains the complete visual system for the page. The two PNG files in `public/` are the transparent TheySix glyph and its square 256 × 256 export. The current public site intentionally has one static page; the former vote, leaderboard, and rules routes are absent. Navigation and footer placeholders in the layout remain commented out until those pages are ready.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package.json`.
- `npm run dev` starts the local Next.js development server.
- `npm run typecheck` runs TypeScript with `tsc --noEmit`.
- `npm run build` runs the type check and creates a production Next.js build.
- `npm run start` serves an existing production build.

There is no test script or test framework configured. Use the type check and production build to verify changes to this small static page.

## Coding Style & Naming Conventions

The app uses TypeScript and React server components. TypeScript strict mode is enabled in `tsconfig.json`. Keep route files in the App Router structure under `src/app/`. Use the existing CSS tokens in `globals.css` so the page stays consistent with the TheySix main site and wiki: near-black surfaces, warm cream text, and turquoise accents. Avoid reintroducing the retired green SMP branding. No linter or formatter configuration is present in this repository.
