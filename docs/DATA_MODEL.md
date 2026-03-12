# Data Model v0

This document defines the initial backend entities for Attend before ORM selection.

## Core principles

- Keep account identity separate from public profile data.
- Keep presence evidence separate from long-lived social data.
- Keep billing/entitlement state separate from account identity.
- Use explicit retention categories for sensitive data.

## Core entities

### accounts
- internal account record
- lifecycle status
- created_at / updated_at

### account_identifiers
- account_id
- identifier_type: `email` or `phone`
- identifier_value_normalized
- verified_at
- unique per identifier

This table lets auth remain flexible until the final identity method is chosen.

### public_profiles
- account_id
- handle
- display_name
- bio
- avatar_asset_key
- visibility flags

### memberships
- account_id
- plan_type
- trial_started_at
- trial_ends_at
- subscription_status
- current_period_starts_at
- current_period_ends_at

### venues
- venue account boundary
- public metadata
- activation status
- challenge policy config

### venue_admins
- venue_id
- account_id
- role

### curator_roles
- account_id
- curator_status
- lead_rank signals

### qr_challenges
- venue_id
- challenge_token_hash
- expires_at
- displayed_from
- displayed_until
- status

### presence_claims
- account_id
- venue_id
- qr_challenge_id
- claimed_at
- claim_status
- device_fingerprint_hash
- review_flags

### perks
- venue_id
- title
- rules_json
- active_from / active_until

### perk_redemptions
- perk_id
- account_id
- presence_claim_id
- redeemed_at
- redemption_status

### ephemeral_posts
- account_id
- venue_id nullable
- content payload
- expires_at
- deleted_at

### follower_edges
- source_account_id
- target_account_id
- state

### analytics_events
- account_id nullable
- venue_id nullable
- event_name
- event_properties_json
- occurred_at

### admin_audit_log
- actor_account_id nullable
- action
- entity_type
- entity_id
- metadata_json
- created_at

## Retention categories

- account and entitlements: long-lived
- audit and financial support records: policy-defined long-lived
- presence evidence: short-lived unless escalated for fraud/accounting reasons
- ephemeral content: TTL deletion
- analytics events: aggregated/trimmed regularly
