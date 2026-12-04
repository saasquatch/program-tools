---
"@saasquatch/mint-components": patch
---

Fix sqm-widget-verification sending the Impact 2FA mutation (`requestImpactPublisherEmail2FA`) for users who aren't connected to Impact, which failed with "No Impact connection". Email verification now always uses `requestUserEmailVerification`/`verifyUserEmail`; only the partner banking info form uses Impact 2FA. Email verification is now required before the connected check, so a connected user with an unverified email sees the email verification step. sqm-widget-verification-controller no longer crashes on an empty template, which left verified users stuck on the email verification modal.
