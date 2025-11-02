## PoseSnap marketing site

This directory contains the Vercel-ready landing page for the PoseSnap CLI.

### Commands

```bash
npm install       # install dependencies
npm run dev       # run local development server
npm run lint      # type-aware ESLint
npm run build     # production build
npm run start     # serve production build
```

### Environment

- Framework: Next.js App Router (React 19 / Next 16).
- Styling: Tailwind CSS v4 (utility classes via `@import "tailwindcss";`).

The homepage (`src/app/page.tsx`) highlights CLI features, usage, and sample output. Tailwind styles keep the layout responsive and dark-mode friendly.
