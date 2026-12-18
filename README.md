# Decilog

Decilog is a Next.js project initialized with TypeScript, ESLint, Prettier, and a basic application folder structure.

## Project Structure

```text
.
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── src
    ├── app
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components
    │   ├── README.md
    │   └── app-shell.tsx
    ├── lib
    │   ├── README.md
    │   └── utils.ts
    └── styles
        └── README.md
```

## Folder and File Overview

`src/app` contains the Next.js App Router entry points, including the root layout, global styles, and home page.

`src/components` contains shared React components used across the application.

`src/lib` contains shared utilities, service clients, and domain helper functions.

`src/styles` is reserved for shared style modules or design tokens that are not colocated with a specific route.

`eslint.config.mjs` defines the ESLint configuration for the project.

`next.config.ts` contains the Next.js configuration.

`tsconfig.json` configures TypeScript compiler options and path aliases.

`package.json` defines project dependencies and scripts for local development, linting, formatting, building, and starting the app.

## Pre-commit Hooks

This project uses Husky with `lint-staged` to run checks before each commit.

- ESLint runs on staged JavaScript and TypeScript files.
- Prettier formats staged supported files automatically.
- The commit is blocked if linting fails.
