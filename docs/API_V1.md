# API v1 Seed

These are the first implemented API surfaces for backend scaffolding.

## Health

- `GET /api/health`

## Auth

- `POST /api/auth/register`
  - body: `identifier`, `password`, optional `displayName`
- `POST /api/auth/login`
  - body: `identifier`, `password`
- `POST /api/auth/refresh`
  - body: `refreshToken`
- `POST /api/auth/logout`
  - body: `refreshToken`
- `GET /api/auth/me`
  - requires `Authorization: Bearer <accessToken>`

## Memberships

- `GET /api/memberships/status`
  - requires `Authorization: Bearer <accessToken>`
- `POST /api/memberships/activate-trial`
  - requires `Authorization: Bearer <accessToken>`
  - optional body: `accountId` for self-check enforcement

## Presence

- `POST /api/presence/redeem-qr`
  - requires `Authorization: Bearer <accessToken>`
  - body: `challengeToken`, optional `venueId`, optional `deviceFingerprint`
- `GET /api/presence/history`
  - requires `Authorization: Bearer <accessToken>`

## Current implementation scope

- auth, memberships, and presence are contract-level in-memory implementations
- persistence is not wired yet
- QR signature validation is not wired yet
- fraud controls are placeholder-level except duplicate challenge replay prevention per account

## Conventions

- Prefix all routes with `/api`.
- Return structured JSON payloads.
- Keep IDs opaque and stable.
- Do not leak internal fraud rules through client-facing responses.
