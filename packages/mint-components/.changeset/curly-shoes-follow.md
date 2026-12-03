---
"@saasquatch/mint-components": patch
---

Show non-branded payment information alert copy in sqm-payout-status-alert and sqm-tax-and-cash-dashboard when brandedSignup is false, with "Edit payout information" opening impact.com in a new tab. Fix sqm-tax-and-cash `dashboard_bankNameMismatchHeader`/`Description`, which were never forwarded to the dashboard, by renaming them to `dashboard_bankTaxNameMismatchHeader`/`Description`.
