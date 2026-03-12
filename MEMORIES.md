# Attend Backend Memories

## Current decisions
- Backend is a separate repo from web and mobile.
- Preferred stack is NestJS + Fastify + Postgres.
- Self-host-friendly design is preferred to keep ongoing cost predictable.
- Cloudflare sits in front for edge security and routing.
- Mobile apps do not process payments.
- Membership offer is fixed: 14-day trial, then $5/month.
- Presence verification starts with short-lived venue QR challenges.

## Data principles
- Store minimal account data.
- Separate account identity from public profile data.
- Keep ephemeral content short-lived and TTL-driven where possible.
- Avoid storing route history or unnecessary location history.

## Open decisions
- Whether login uses email, phone, or both.
- Exact retention windows for presence evidence, audit logs, and ephemeral content.
- Whether venues have subscription billing, perk-based participation, or both.
- Whether Redis is needed in phase 1 or only after initial rollout.

## Risks to keep visible
- QR sharing and replay abuse.
- Store policy issues if mobile purchase language is careless.
- Cold-start operational burden for venues and curators.
- Overengineering fraud systems before basic product validation.
