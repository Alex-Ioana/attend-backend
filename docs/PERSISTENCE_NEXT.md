# Persistence Next Step

The current backend uses repository interfaces with in-memory implementations.

## What is already done

- `AuthService`, `MembershipsService`, and `PresenceService` now depend on repository abstractions.
- `DatabaseModule` provides the current in-memory implementations.
- Swapping to Postgres should not require controller changes.

## Next install step

Run in `attend-backend`:

```powershell
npm install
```

This is needed because `package.json` now declares:
- `pg`
- `@types/pg`

## Next code step after install

Implement Postgres-backed providers for:
- auth accounts
- auth sessions
- memberships
- presence claims

Then update `DatabaseModule` to bind repository tokens to Postgres implementations instead of the in-memory classes.
