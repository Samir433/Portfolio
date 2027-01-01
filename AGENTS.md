# Portfolio project instructions

## Project overview

- This is a personal portfolio built with Next.js 13 App Router, React 18, TypeScript, Tailwind CSS, and Framer Motion.
- The application lives in `app/`. The home page composes the portfolio sections from `app/components/sections/`.
- Profile, experience, skills, projects, and achievement content is centralized in `app/lib/data.ts`.
- Shared UI components are in `app/components/ui/`; shared helpers are in `app/lib/utils.ts`.
- Static assets belong in `public/` and are referenced from the site root.
- The `@/*` TypeScript alias maps to the repository root.

## Working in this repository

- Follow the existing App Router, React, TypeScript, and Tailwind patterns. Keep TypeScript strict and avoid adding dependencies for functionality the current stack can provide.
- Keep portfolio content in `app/lib/data.ts` when it fits the existing data model. Update the consuming components if that model changes.
- Preserve the site's responsive layout, dark/light theme support, accessibility, and existing visual design system when changing UI.
- Keep profile and career claims accurate; do not invent credentials, dates, employers, or project outcomes.
- Do not commit credentials or local environment files. `.env*` files are ignored.
- Avoid unrelated formatting or configuration changes.
- Follow `.agents/AGENTS.md` to keep project documentation current. See `.agents/README.md` for the agent entry points.

## Validation

- Install from the lockfile with `npm ci` when dependencies are not already installed.
- Run `npm run lint` and `npm run build` for code changes when practical.
- There is no test script configured in `package.json` currently.

## Useful commands

- `npm run dev` — start the development server.
- `npm run lint` — run Next.js linting.
- `npm run build` — create a production build.
- `npm start` — serve the production build.
