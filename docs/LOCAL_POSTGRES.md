# Local Postgres Run

## 1. Start Postgres in Docker

```powershell
docker run --name attend-postgres `
  -e POSTGRES_USER=postgres `
  -e POSTGRES_PASSWORD=postgres `
  -e POSTGRES_DB=attend `
  -p 5432:5432 `
  -d postgres:16
```

## 2. Create `.env`

Copy `.env.example` to `.env`.

Expected database URL:

```text
postgres://postgres:postgres@127.0.0.1:5432/attend
```

## 3. Apply schema

Use any Postgres client to run:

- `db/schema.sql`

If you have `psql` available:

```powershell
psql "postgres://postgres:postgres@127.0.0.1:5432/attend" -f db/schema.sql
```

## 4. Start backend

```powershell
npm run start:dev
```

## Notes

- The backend now expects Postgres repositories, not in-memory ones.
- Register/login, trial activation, and QR claim history will persist once schema is applied.
