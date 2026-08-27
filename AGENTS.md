# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

- **coelib** — TanStack Start (Vite + React + TypeScript) app.
- Package manager: **bun** (use `bun install`, `bun run dev`, etc. — do not use npm/yarn).
- Styling: Tailwind CSS + shadcn/ui (`components.json`).
- Routing: `@tanstack/react-router` with file-based routes in `src/routes`.

## Setup

```bash
bun install
bun run dev
```

## Conventions

- Do not hand-edit `src/routeTree.gen.ts` — it is regenerated automatically by the router plugin.
- New shadcn components go in `src/components/ui`.
- Shared utilities go in `src/lib`.
- Custom hooks go in `src/hooks`.
- Run `bun run lint` and `bun run format` before committing.
