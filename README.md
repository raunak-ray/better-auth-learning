# Better Auth Learning

A dummy project built for testing the Better Auth integration.

## Run

### 1. Start PostgreSQL

```bash
cd backend
docker compose up -d
```

### 2. Run the backend

```bash
cd backend
cp .env.example .env
```

Fill in `BETTER_AUTH_SECRET`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET`.

```bash
bun install
bunx drizzle-kit migrate --config=src/db/drizzle.config.ts
bun run dev
```

The backend runs at http://localhost:5000.

### 3. Run the frontend

```bash
cd web
cp .env.example .env
bun install
bun run dev
```

The frontend runs at http://localhost:3000.

For GitHub login, set the OAuth app callback URL to `http://localhost:5000/api/auth/callback/github`.
