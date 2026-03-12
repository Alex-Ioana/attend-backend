# Auth Decision Needed

Backend scaffolding is underway, but one product decision remains a hard dependency for clean implementation:

- account identity method: email, phone, or both

This decision affects:
- onboarding flows
- session recovery
- abuse prevention
- messaging infrastructure
- privacy posture

Recommendation: resolve this before implementing auth endpoints beyond placeholders.
