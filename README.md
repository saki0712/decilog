# Decilog

Decilog uses Next.js, TypeScript, Prisma, and PostgreSQL.

## Local Development with Docker

Prerequisite: Docker with Docker Compose. Start Docker Desktop before running these commands.

```sh
cp .env.example .env
docker compose up --build
```

Open http://localhost:3000. Compose starts PostgreSQL 17, waits for it to become healthy, generates Prisma Client, applies committed migrations, and starts the Next.js development server. Source changes under `src` reload automatically. Rebuild after changing dependencies, configuration, or the Dockerfile.

The database is persisted in the `postgres_data` Docker volume. `docker compose down` stops the services while keeping the data. The bundled credentials are for local development only; both published ports bind to localhost.

Verify the connection from the application container:

```sh
docker compose exec app npm run db:status
docker compose exec app npm run db:check
```

The database check uses the shared Prisma client to run a basic query and a transactional read/write against a temporary table, which is removed automatically. It does not add application data.

If a port is occupied, set `APP_PORT` or `DB_PORT` in `.env`. For example, `DB_PORT=5433` publishes PostgreSQL on localhost:5433. Also update the port in the host's `DATABASE_URL` when running Prisma commands outside Docker. The container always connects to `db:5432`.

## Run the App on the Host

Use Node.js 22.12+ (22.x) or Node.js 24+. With `.env` copied from `.env.example`:

```sh
docker compose up -d db
npm ci
npm run db:deploy
npm run db:check
npm run dev
```

`npm ci` generates Prisma Client automatically; client generation and `npm run build` do not require a running database. `src/lib/db.ts` provides a lazy, shared client via `getDb()` for server-side code. Next.js loads `.env` for the app; the Prisma CLI and database check load it with dotenv. Never expose database credentials via `NEXT_PUBLIC_` variables or commit `.env`.

## Database Workflow

```sh
npm run db:validate
npm run db:migrate -- --name describe_your_change
npm run db:generate
npm run db:status
```

Edit `prisma/schema.prisma` before creating a migration and commit the generated SQL under `prisma/migrations`. Prisma 7 requires explicit client generation after schema changes. When developing entirely in Docker, run the migration and generation commands on the host against the published database port; the container mounts migration files read-only.

The bootstrap migration establishes migration history with `SELECT 1`; domain tables will be designed in issue #3. `db:deploy` applies existing migrations and is used on container startup and in CI. CI also validates the schema and runs the database check against PostgreSQL.

### Production Database (Supabase)

Production provisioning and deployment are handled separately. Configure `DATABASE_URL` with the Supabase runtime connection string. If using a transaction pooler at runtime, set `DIRECT_URL` to a direct or session-pooler connection for migrations; the Prisma CLI prefers `DIRECT_URL` when provided. Use the connection details and TLS settings supplied by Supabase. Do not run `db:migrate` against production; deploy reviewed migrations with `db:deploy`.

## Project Structure

```text
.
├── .env.example
├── Dockerfile
├── README.md
├── docker-compose.yml
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── prisma
│   ├── migrations
│   └── schema.prisma
├── prisma.config.ts
├── scripts
│   └── check-db.ts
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
    │   ├── db.ts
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
