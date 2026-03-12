# QR Presence Flow v1

## Goal

Verify venue presence with low friction while limiting screenshot/replay abuse.

## Model

- Venue displays a short-lived signed QR challenge.
- QR rotates on a fixed window, recommended 15 to 30 seconds.
- Mobile app scans the QR and sends the challenge to backend.
- Backend validates signature, venue, expiry, member session, and replay rules.
- Backend records a `presence_claim` if accepted.

## Minimum anti-abuse controls

- signed challenge payloads
- short expiry window
- store only challenge hash server-side when possible
- one accepted claim per member per challenge
- per-device and per-account rate limiting
- venue-level anomaly monitoring
- optional cooldown between claims at the same venue

## Important non-goals

- do not attempt route tracking
- do not store continuous location history
- do not expose fraud heuristics to clients

## Future hardening options

- venue device heartbeat tied to challenge generation
- staff confirmation mode for high-value perks
- challenge binding to active event windows
- risk scoring for repeated multi-account behavior on same device
