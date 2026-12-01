# Deploying: Vercel (web) + Render (API) + Neon (database)

```
Browser → Vercel (apps/web, Next.js) ──server-side fetch──▶ Render (apps/api, NestJS) ──▶ Neon (Postgres)
```

The web app calls the API from the Next.js server (not the browser), so `API_URL`
only needs to be set on Vercel. CORS only matters for direct browser calls such as Swagger.

## 1. Database (Neon)

1. Create a free project at neon.tech.
2. Copy the **direct** connection string (turn off "Pooled connection"). Prisma
   migrations do not work through the pooler. It looks like
   `postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require`.
   With the Neon CLI, `neon env pull` writes it to `.env.local` as
   `DATABASE_URL_UNPOOLED` (the pooled one is `DATABASE_URL`). Use the unpooled value
   for Render's `DATABASE_URL`: the API is a long-running server, and Prisma does not
   work well through the pooler without extra flags.
3. Keep it private. Never commit it. Note: `apps/api/.env` overrides environment
   variables when running inside the repo, so local runs always use the local database.

## 2. Create tables and seed data (once, from your machine)

Run these against Neon by passing the URL for one command only:

```bash
DATABASE_URL="<neon connection string>" npm run db:deploy --workspace=apps/api
DATABASE_URL="<neon connection string>" npm run db:seed
```

The seed deletes and recreates all rows. Run it again only when you want to reset content.

## 3. API (Render)

1. render.com → New → **Blueprint** → pick this repo. It reads `render.yaml`.
2. When prompted, set:
   - `DATABASE_URL`: the Neon connection string from step 1.
   - `CORS_ORIGIN`: `https://congnguyen.vercel.app`
3. Deploy. Verify `https://<service>.onrender.com/api/profile` returns JSON.

The free plan sleeps after inactivity, so the first request can take about a minute.
Migrations run automatically on every start (`prisma migrate deploy`).

## 4. Web (Vercel)

1. Project → Settings → Environment Variables → add `API_URL` =
   `https://<service>.onrender.com` (no trailing slash, no `/api`).
2. Redeploy the latest deployment.

## Updating content later

Edit `apps/api/prisma/seed.ts`, then rerun the seed command from step 2.
