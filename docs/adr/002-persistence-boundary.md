# ADR 002: Persistence Boundary

## Status
Accepted

## Decision

Backend services should depend on repository interfaces instead of owning in-memory state directly.

## Reasoning

- keeps controllers and service contracts stable while persistence evolves
- allows in-memory development now and Postgres-backed implementations next
- reduces coupling between domain logic and storage concerns

## Current binding

`DatabaseModule` binds repository tokens to in-memory repository classes.

## Planned binding

After `pg` is installed, `DatabaseModule` should bind the same tokens to Postgres repository classes.
