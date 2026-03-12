# ADR 001: Auth Identity Model

## Status
Proposed

## Context

The product has not yet committed to `email`, `phone`, or `both` as the account identity method. The backend still needs a stable foundation for auth and recovery flows.

## Decision

Use an `accounts` table plus a separate `account_identifiers` table.

- `accounts` stores the internal account record.
- `account_identifiers` stores normalized login identifiers.
- Identifier types supported initially by schema: `email`, `phone`.
- Verification state is tracked per identifier.

## Consequences

Positive:
- final auth method can be chosen later without redesigning the account model
- multi-identifier accounts are possible if needed
- public profile remains decoupled from login identity

Negative:
- slightly more complex auth queries than a single-column login model
- verification and recovery flows need explicit design per identifier type

## Follow-up

Before auth implementation is completed, choose one of:
- email only
- phone only
- both email and phone
