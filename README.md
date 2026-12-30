# Pranab Prakash Das — Personal Profile Website

This repository contains the single-page Next.js website for the personal profile of Pranab Prakash Das.

> **Current status:** Homepage skeleton. All 11 sections, navigation and responsive layouts are in place. Copy and photographs are bracketed placeholders awaiting verified content; visual refinement and the motion system come later.

## Technology Stack

- **Framework:** Next.js (App Router, `src/` directory)
- **UI Library:** React
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **UI Primitives Foundation:** shadcn/ui (`components.json`, restyle-ready)
- **Icons:** `@phosphor-icons/react`
- **Motion:** `motion` (installed for future selective use)
- **Fonts:** Instrument Serif, Instrument Sans, and Noto Sans Oriya via `next/font/google`
- **Utilities:** `clsx`, `tailwind-merge`, `class-variance-authority`
- **Tooling:** ESLint, Prettier (`prettier-plugin-tailwindcss`), PostCSS

## Prerequisites

- **Node.js:** 20.x or newer (verified with v24.4.1)
- **Package manager:** npm 10+ (verified with 11.6.0)

## Getting Started

Install dependencies:

```powershell
npm install
```

Start the local development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command                | Description                                   |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the Next.js development server          |
| `npm run build`        | Build the production application              |
| `npm run start`        | Run the compiled production server            |
| `npm run lint`         | Run ESLint across the repository              |
| `npm run typecheck`    | Run TypeScript type checking (`tsc --noEmit`) |
| `npm test`             | Check content records and publishing rules    |
| `npm run format`       | Format files with Prettier                    |
| `npm run format:check` | Check formatting without modifying files      |

## Project Structure

```text
.
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── biography/
│   │   ├── career/
│   │   ├── leadership/
│   │   ├── regional/
│   │   ├── public-life/
│   │   └── personal/
│   ├── icons/
│   ├── fonts/
│   ├── robots.txt
│   └── manifest.webmanifest
├── src/
│   ├── app/                # Next.js App Router entry points & global styles
│   ├── components/         # layout, sections, editorial, ui, motion
│   ├── content/            # Structured content modules (separate from UI)
│   ├── hooks/              # Reusable React hooks
│   ├── lib/                # utils, content selectors, seo, constants
│   ├── types/              # Shared TypeScript types
│   └── styles/             # Additional global styling resources
├── docs/                   # Approved project documentation
├── .github/workflows/      # Future CI/CD workflows
├── components.json         # shadcn/ui configuration
├── eslint.config.mjs       # ESLint flat config
├── next.config.ts          # Next.js configuration
├── postcss.config.mjs      # PostCSS / Tailwind configuration
├── tsconfig.json           # TypeScript strict configuration
├── .prettierrc.json        # Prettier configuration
└── .env.example            # Example environment variables
```

## Documentation

Read these project specifications before implementing features:

1. [docs/design.md](docs/design.md) — Visual design system, palette, typography, layout, and responsive rules
2. [docs/architecture.md](docs/architecture.md) — Server-first architecture, dependencies, and performance standards
3. [docs/content-model.md](docs/content-model.md) — Structured content entities, verification rules, and localisation
4. [docs/interaction-motion.md](docs/interaction-motion.md) — Motion tokens, interaction levels, and reduced-motion rules
5. [docs/implementation-guide.md](docs/implementation-guide.md) — Phased implementation workflow and acceptance criteria

## Environment Variables

Copy `.env.example` to `.env.local` only if you need to override the site URL:

```powershell
Copy-Item .env.example .env.local
```

No environment variables or external services are required to run the project locally. Never commit `.env.local` or secrets.
