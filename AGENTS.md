# AGENTS.md

## npm Commands

Use only the npm scripts and commands defined for this project.

- `npm install` - install dependencies
- `npm run dev` - start local development server (Next.js + Turbopack)
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run ESLint checks

## Build

- Primary build command: `npm run build`
- Production start command (after build): `npm run start`

## Do Not Run

- Do not run undefined npm scripts (anything not listed in `package.json`).
- Do not run destructive package operations without explicit approval, including:
  - `npm audit fix --force`
  - `npm update` (bulk dependency upgrades)
  - `npm publish`
- Do not run commands that alter lockfile/dependencies unless the task explicitly requires it.

## Architecture

### Stack Overview

- Framework: Next.js 15 (App Router)
- Language: TypeScript (strict mode enabled)
- UI: React 19 + shadcn/ui (Radix primitives)
- Styling: Tailwind CSS v4
- Charts: Recharts
- Theme: `next-themes`

### Directory Structure

- `src/app/` - app entry, layout, global styles, page
- `src/components/` - feature and shared components
- `src/components/ui/` - reusable UI primitives
- `src/lib/` - utilities and shared logic (e.g., quartile calculations)
- `package.json` - scripts and dependency definitions
- `components.json` - shadcn/ui configuration and aliases

### Key paterns

- Client-first main page (`"use client"`) with React state/hooks.
- Chart data and settings are strongly typed.
- UI settings are persisted using TTL-based local storage helpers.
- Filtering logic combines model selection, display mode, and quartile price ranges.
- Reusable UI components are composed from `src/components/ui/*`.

### Important Rules

- Keep TypeScript strict-safe; avoid `any`.
- Follow existing import alias convention (`@/*`).
- Maintain pricing unit consistency (`per 1M tokens`).
- When adding settings, update:
  - settings type definitions
  - defaults
  - persistence behavior
- Prefer extending existing UI primitives before creating one-off components.

## Additional Information

- If a plan markdown file is created, it must be placed in:
  - `.agents/plans/`
- Recommended naming format:
  - `.agents/plans/<task-name>.md`
