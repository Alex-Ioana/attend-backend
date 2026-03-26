# Attend Backend

This repository is the shared backend engine for Attend web and mobile clients.

## Documentation

- [Documentation index](docs/README.md)
- [Project context](CONTEXT.md) — scope and boundaries for this repo
- [Memories](MEMORIES.md) — decisions, open questions, and risks
- [Changelog](CHANGELOG.md)

## Status

This is a manual scaffold for the initial backend structure. Package installation has not been completed in this environment because the local package-manager setup is currently broken (`npm` is not usable here yet).

## Target stack

- NestJS
- Fastify
- Postgres
- Cloudflare in front of the service for edge security and routing

## Initial domain areas

- auth
- accounts
- memberships
- venues
- curators
- presence
- perks
- content
- analytics
- admin

## Expected setup once package tooling is fixed

1. Install dependencies.
2. Copy `.env.example` to `.env`.
3. Start Postgres locally.
4. Run typecheck/build.
5. Start the backend in development mode.

## Notes

- Payments are web-only.
- Mobile apps are free and consume backend APIs.
- Presence verification starts with short-lived QR challenges.
- Backend is the source of truth for entitlements and abuse controls.
