# Samir Atpadkar — Portfolio

A responsive personal portfolio for an AI/ML Engineer focused on generative AI, agentic workflows, and production backends. The site is built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Portfolio sections for profile, experience, skills, projects, coding profiles, and contact.
- Responsive layout with dark and light themes.
- Scroll-triggered reveals, a reading-progress indicator, and responsive hover/press feedback.
- Reusable UI components with reduced-motion support.
- Static assets, including the portfolio resume, served from `public/`.

## Requirements

- Node.js and npm.

## Getting started

```bash
git clone https://github.com/Samir433/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run the Next.js lint command. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build locally. |

There is currently no test script configured in `package.json`.

## Project structure

```text
app/
  components/
    sections/   Page sections
    ui/         Reusable interface components
  lib/
    data.ts     Portfolio profile, experience, skills, and projects
    utils.ts    Shared utilities
  page.tsx      Home page composition
  layout.tsx    Root layout, metadata, fonts, and theme provider
public/         Static images, icons, and resume
```

## Updating portfolio content

Edit [`app/lib/data.ts`](./app/lib/data.ts) to update profile details, social links, education, experience, skills, projects, and achievements. Update the relevant section component under `app/components/sections/` when changing how that content is presented. Replace `public/Resume.pdf` with the current resume and `public/profile.jpg` with an optimized square portrait; the hero section uses these paths. Put other static files in `public/` and reference them from the site root.

## Deployment

The project has a Netlify Next.js configuration in `netlify.toml` and can also be deployed to a Next.js-compatible host such as Vercel. Run `npm run build` to check a production build before deploying.

## Instructions for AI coding tools

Read [`AGENTS.md`](./AGENTS.md) before making changes. It contains the shared project conventions and validation guidance. Claude and GitHub Copilot instruction files refer back to those shared instructions. [`.agents/AGENTS.md`](./.agents/AGENTS.md) defines documentation update requirements, and [`.agents/README.md`](./.agents/README.md) lists the available agent entry points.
