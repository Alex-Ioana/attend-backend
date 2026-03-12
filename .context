Attend backend repo context

Purpose
- Shared backend engine for Attend web and mobile clients.
- Owns business logic, auth, memberships, presence verification, perks, and analytics ingestion.
- Runs behind Cloudflare at the edge, but is not implemented as a Workers-only backend.

Product constraints
- Mobile apps are free on Android and iOS.
- Payments are handled on the web platform, not inside the mobile apps.
- Subscription for members: 14-day trial, then $5/month.
- Presence proof is based on short-lived venue QR challenges with anti-replay protections.
- Privacy goal: collect and retain only the minimum data required for platform function and fraud control.

Architecture direction
- Framework target: NestJS with Fastify.
- Primary database: Postgres.
- Cloudflare Zero Trust is for internal/admin protection layers, not consumer auth.
- Keep vendor lock-in low and preserve ability to self-host for cost control.

Boundaries
- Do not move core business rules into Cloudflare Workers or frontend clients.
- Keep auth, entitlements, QR redemption, venue logic, and analytics event intake here.
- Expose stable APIs for attend-web and attend-mobile.

Initial modules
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

Working rule
- Treat this repo as the source of truth for domain behavior.
