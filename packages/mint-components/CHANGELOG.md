# Changelog

## 2.5.12

### Patch Changes

- [#583](https://github.com/saasquatch/program-tools/pull/583) [`0034568`](https://github.com/saasquatch/program-tools/commit/003456810b25bab65f362f238bcb9aa725d08fb1) Thanks [@00salmon](https://github.com/00salmon)! - Fix sqm-widget-verification sending the Impact 2FA mutation (`requestImpactPublisherEmail2FA`) for users who aren't connected to Impact, which failed with "No Impact connection". Email verification now always uses `requestUserEmailVerification`/`verifyUserEmail`; only the partner banking info form uses Impact 2FA. Email verification is now required before the connected check, so a connected user with an unverified email sees the email verification step. sqm-widget-verification-controller no longer crashes on an empty template, which left verified users stuck on the email verification modal.

## 2.5.11

### Patch Changes

- [#579](https://github.com/saasquatch/program-tools/pull/579) [`a91c026`](https://github.com/saasquatch/program-tools/commit/a91c02644fe3aea4457e287b210f7ed8a9a342c6) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Show non-branded payment information alert copy in sqm-payout-status-alert and sqm-tax-and-cash-dashboard when brandedSignup is false, with "Edit payout information" opening impact.com in a new tab. Fix sqm-tax-and-cash `dashboard_bankNameMismatchHeader`/`Description`, which were never forwarded to the dashboard, by renaming them to `dashboard_bankTaxNameMismatchHeader`/`Description`.

## 2.5.10

### Patch Changes

- [#576](https://github.com/saasquatch/program-tools/pull/576) [`99ff51a`](https://github.com/saasquatch/program-tools/commit/99ff51aaa9f5077f1a73235f71926d8a1ac79ebf) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Tax-and-cash forms now show the "existing impact.com account" message as a transparent info message with friendlier default copy that includes the participant's email via `{emailAddress}`. The general form submission error now tells participants the problem is usually temporary and to try again in a few minutes.

## 2.5.9

### Patch Changes

- [#574](https://github.com/saasquatch/program-tools/pull/574) [`122d610`](https://github.com/saasquatch/program-tools/commit/122d6104019c48ed079a21790fc81e5aa0728fda) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Update sqm-partner-info-modal to not prefill country and throw locale country to the top of the select

## 2.5.8

### Patch Changes

- [#561](https://github.com/saasquatch/program-tools/pull/561) [`99f5ecc`](https://github.com/saasquatch/program-tools/commit/99f5eccd4c5cc073d7fefa9016c247e65dbc6721) Thanks [@00salmon](https://github.com/00salmon)! - Remove signed user JWTs from stories and demo registration flows. Stories now render from canned GraphQL data (`@saasquatch/component-boilerplate/canned`) instead of live staging tenants, and the instant-access and referred registration demos use an unsigned token.

  - `@saasquatch/component-boilerplate` ^1.6.13. Component behaviour is unchanged.

## 2.5.7

### Patch Changes

- [#570](https://github.com/saasquatch/program-tools/pull/570) [`b294005`](https://github.com/saasquatch/program-tools/commit/b294005896bac21e10f46288e47ea55e90caed47) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Fix unneeded params being queried which resulted in very long load times from usePayoutStatus.ts

## 2.5.6

### Patch Changes

- [#565](https://github.com/saasquatch/program-tools/pull/565) [`48d4b71`](https://github.com/saasquatch/program-tools/commit/48d4b711c1d6839aed205a99c299f111606475ce) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Export secondaryButton parts in sqm-portal-register

## 2.5.5

### Patch Changes

- [#560](https://github.com/saasquatch/program-tools/pull/560) [`857a1b8`](https://github.com/saasquatch/program-tools/commit/857a1b8777766797d8489323ba7785b6c0970bbf) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - Dependency and security update. Component APIs are unchanged.

  - Built with `@stencil/core` 2.22 (was 2.4), which regenerates the compiled output and loader.
  - `@saasquatch/component-boilerplate` ^1.6.12.
  - Editor demo previews merge `demoData` with `@fastify/deepmerge` instead of `deepmerge`, which has an unfixed advisory. Merging is unchanged: `demoData` arrays still replace defaults. `__proto__`, `constructor` and `prototype` keys are now ignored.
  - `jsonpointer` 5 for form field names: `__proto__`, `constructor` and `prototype` path segments are ignored at any depth.
  - `@saasquatch/stencilbook`, `deepmerge`, `dom-context` and `fast-equals` are no longer installed as runtime dependencies.

- [#560](https://github.com/saasquatch/program-tools/pull/560) [`857a1b8`](https://github.com/saasquatch/program-tools/commit/857a1b8777766797d8489323ba7785b6c0970bbf) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - `sqm-email-verification` no longer throws `Cannot read properties of null (reading 'email')` when the user lookup returns no viewer

- [#560](https://github.com/saasquatch/program-tools/pull/560) [`857a1b8`](https://github.com/saasquatch/program-tools/commit/857a1b8777766797d8489323ba7785b6c0970bbf) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - `sqm-widget-verification` only shows the partner info step once the participant has a cash reward that is not cancelled or expired; otherwise verified participants go straight to the verified content

- [#560](https://github.com/saasquatch/program-tools/pull/560) [`857a1b8`](https://github.com/saasquatch/program-tools/commit/857a1b8777766797d8489323ba7785b6c0970bbf) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - `sqm-widget-verification` dialog is aligned to the top of the widget instead of its vertical centre, so participants no longer scroll through tall embedded widgets to find it

## 2.5.4

### Patch Changes

- [#557](https://github.com/saasquatch/program-tools/pull/557) [`f388745`](https://github.com/saasquatch/program-tools/commit/f388745e16f40971d9ecc4ac268f4fe9e889141e) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - Update `sqm-portal-footer` "Powered by" logo to the new impact.com wordmark

## 2.5.3

### Patch Changes

- [#555](https://github.com/saasquatch/program-tools/pull/555) [`1aa3676`](https://github.com/saasquatch/program-tools/commit/1aa36760d1094615eb25e6d012d0492908acb0bf) Thanks [@00salmon](https://github.com/00salmon)! - allow `sqm-referral-codes` to be placed in `sqm-titled-section`

## 2.5.2

### Patch Changes

- [#553](https://github.com/saasquatch/program-tools/pull/553) [`b67b2fe`](https://github.com/saasquatch/program-tools/commit/b67b2fecdd002f0b24fbc6a2ee18b06f30192221) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Update components using sl-select to use sqm-input-color as input text

## 2.5.1

### Patch Changes

- [#549](https://github.com/saasquatch/program-tools/pull/549) [`63526cf`](https://github.com/saasquatch/program-tools/commit/63526cfab1a9cd1993bc67ff3682bdf8153ca196) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - Fixes

  - Promo Codes title not rendering in production microsites.
  - Widget verification modal controls unfocusing in the content editors.
  - Add loading skeleton state to sqm-referral-codes-view
  - Add loading skeleton state to sqm-pagination-view

## 2.5.0

### Minor Changes

- [#536](https://github.com/saasquatch/program-tools/pull/536) [`8bcc9bb`](https://github.com/saasquatch/program-tools/commit/8bcc9bb001e39c6f4be738787c2c1123c03298dc) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - Adds @csspart metadata so Portal can expose editable parts for editing.

## 2.4.9

### Patch Changes

- [#544](https://github.com/saasquatch/program-tools/pull/544) [`77040f8`](https://github.com/saasquatch/program-tools/commit/77040f8f9eae6a416c6a7fb27e5b0cd015b692a4) Thanks [@00salmon](https://github.com/00salmon)! - show no warnings if balance is currently zero

## 2.4.8

### Patch Changes

- [#541](https://github.com/saasquatch/program-tools/pull/541) [`f97be17`](https://github.com/saasquatch/program-tools/commit/f97be17b760d268e38b4db0cffb81a71b046e919) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Remove bad param errorCode from startImpactConnection mutation

## 2.4.7

### Patch Changes

- [#539](https://github.com/saasquatch/program-tools/pull/539) [`d80d998`](https://github.com/saasquatch/program-tools/commit/d80d9985564552ac30ab631d7afa1d8c3a350fa1) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Add emailCanBeUsed to GET_USER_PARTNER_INFO query. Display existing partner state + email verification error message
  when email is not verified.

## 2.4.6

### Patch Changes

- [#537](https://github.com/saasquatch/program-tools/pull/537) [`ef5ec67`](https://github.com/saasquatch/program-tools/commit/ef5ec67f965d28534c649a45924a89720c88390b) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - sqm-share-link: fixing customizable link input not being clickable/editable on small screens

## 2.4.5

### Patch Changes

- [#533](https://github.com/saasquatch/program-tools/pull/533) [`c0af652`](https://github.com/saasquatch/program-tools/commit/c0af6527349bf73de83e9596cc96cafd86902e7f) Thanks [@00salmon](https://github.com/00salmon)! - Add missing state for users below payout threshold

- [#535](https://github.com/saasquatch/program-tools/pull/535) [`e4586bb`](https://github.com/saasquatch/program-tools/commit/e4586bb06f4b885e57c974e81e33fa077fe9e9e2) Thanks [@00salmon](https://github.com/00salmon)! - correctly override NEW_PAYEE_REVIEW

## 2.4.4

### Patch Changes

- [#531](https://github.com/saasquatch/program-tools/pull/531) [`cd1e74c`](https://github.com/saasquatch/program-tools/commit/cd1e74ca2caa8ae154705be48cb9761a337b8a53) Thanks [@00salmon](https://github.com/00salmon)! - Update cash support emails to a new support email

## 2.4.3

### Patch Changes

- [#525](https://github.com/saasquatch/program-tools/pull/525) [`66d681c`](https://github.com/saasquatch/program-tools/commit/66d681cd10190d1cb2c9204bd4297867ffc4d39f) Thanks [@00salmon](https://github.com/00salmon)! - Fixes drop targets in mobile view of referral / reward tables

## 2.4.2

### Patch Changes

- [#526](https://github.com/saasquatch/program-tools/pull/526) [`90a18b9`](https://github.com/saasquatch/program-tools/commit/90a18b964687fd9e769bfa597105989b307b6767) Thanks [@Locrian24](https://github.com/Locrian24)! - Add `checkboxOptional` prop to `sqm-marketing-emails-checkbox` so the marketing emails opt-in checkbox can be configured as optional instead of always required.

## 2.4.1

### Patch Changes

- [#523](https://github.com/saasquatch/program-tools/pull/523) [`39be100`](https://github.com/saasquatch/program-tools/commit/39be100d3ddf6d5c81f9ca485f3bdbf4b47a84a6) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Fix sqm-email-verification defaulting to error state. Change sqm-widget-verification-controller to show tax form step one by default and flip state tree so tax and cash displays first rather than verify email.

## 2.4.0

### Minor Changes

- [#521](https://github.com/saasquatch/program-tools/pull/521) [`bae2e05`](https://github.com/saasquatch/program-tools/commit/bae2e05d45dfa31958d34d048d2c94dee60eb2e5) Thanks [@ashley-osuna](https://github.com/ashley-osuna)! - Partner info modal now shows firstName and lastName inputs when either is missing from the user

## 2.3.1

### Patch Changes

- [#519](https://github.com/saasquatch/program-tools/pull/519) [`227477a`](https://github.com/saasquatch/program-tools/commit/227477aee3aaf9c7dbf47431540a57e9b7b2ec3a) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Increase character limit when editing sqm-share-link from 15 to 30

## 2.3.0

### Minor Changes

- [#490](https://github.com/saasquatch/program-tools/pull/490) [`45764c6`](https://github.com/saasquatch/program-tools/commit/45764c67be7f288ea9fb2f0ee23ba652177a2cdc) Thanks [@00salmon](https://github.com/00salmon)! - Add cash reward redemption flow, including the partner info modal, banking info
  form validation-error messaging, and widget verification steps for the
  tax-and-cash experience.

## 2.2.1

### Patch Changes

- [#515](https://github.com/saasquatch/program-tools/pull/515) [`8b2d9ea`](https://github.com/saasquatch/program-tools/commit/8b2d9ea197ca84836edc56f38e4f910add0ce089) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Update styles.ts with sl-input::part(label) font overrides. Update bold style tokens in sqm-dropdown-field, sqm-name-fields, sqm-email-verification, and sqm-lead-dropdown-field.

## 2.2.0

### Minor Changes

- [#494](https://github.com/saasquatch/program-tools/pull/494) [`7981fe9`](https://github.com/saasquatch/program-tools/commit/7981fe95e953e342b0cd1a81f3b744218c612032) Thanks [@zachharrison](https://github.com/zachharrison)! - Add new user-attribute component used to display a user's custom fields in widgets and microsites

## 2.1.13

### Patch Changes

- [#499](https://github.com/saasquatch/program-tools/pull/499) [`0f45046`](https://github.com/saasquatch/program-tools/commit/0f45046f5d56d9803d2c134790ce86c9501c450a) Thanks [@AndiLuo](https://github.com/AndiLuo)! - Update rewardsCountFilteredQuery and integrationRewardsCountFilteredQuery to do conditional querying if EARNED status is passed

## 2.1.12

### Patch Changes

- [#500](https://github.com/saasquatch/program-tools/pull/500) [`041abce`](https://github.com/saasquatch/program-tools/commit/041abce56e60a40c93bdfe2b670aeb564dd8eec9) Thanks [@00salmon](https://github.com/00salmon)! - Fixes issue with the checkbox not properly being set as required in registration forms

All notable changes to this project will be documented in this file.

<!--
  Entries from version 2.1.8 and earlier were authored manually.

  Starting with the first release after 2.1.8, this changelog is generated
  automatically by Changesets (https://github.com/changesets/changesets)
  using the @changesets/changelog-github formatter.
-->

<!-- Changesets-generated entries appear above this line. -->

---

The format below is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.1.11] - 2026-05-06

### Fixed

- \<sqm-password-field>
  - Added ability to customize share links when enabled in the editor

## [2.1.10] - 2026-05-06

### Fixed

- \<sqm-share-link>
  - Added ability to customize share links when enabled in the editor

### Updated

- Bumped stencil-docs-target version

## [2.1.8] - 2026-04-09

### Fixed

- \<sqm-referral-iframe>
  - Added prop to configure query parameter of referral code
- Fixed issue with ICU messages missing required `other` clause

## [2.1.7] - 2026-04-01

### Updated

- Added optimization for Cloudinary hosted images
- Fixed issue when clicking expired email verification links

## [2.1.6] - 2026-03-31

### Updated

- \<sqm-tax-and-cash-dashboard>
  - Update tax section to always display if there's data for tax form status
  - Fix INVALID tax form alert when no tax form type is available
  - Update "w9RequiredDescription" threshold text from $600 to $2000
- \<sqm-payout-status-alert>
  - Update "w9RequiredDescription" threshold text from $600 to $2000

## [2.1.5] - 2026-03-30

### Updated

- Improved loading states for:
  - \<sqm-coupon-code>
  - \<sqm-edit-profile>
  - \<sqm-empty>
  - \<sqm-form-message>
  - \<sqm-instant-access-registration>
  - \<sqm-invoice-table>
  - \<sqm-lead-form>
  - \<sqm-leaderboard-rank>
  - \<sqm-leaderboard>
  - \<sqm-navigation-menu>
  - \<sqm-portal-container>
  - \<sqm-portal-email-verification>
  - \<sqm-qr-code>
  - \<sqm-referral-codes>
  - \<sqm-task-card>
  - \<sqm-indirect-tax-form>
  - \<sqm-payout-details-card>
  - \<sqm-payout-status-alert>
  - \<sqm-tax-and-cash-dashboard>
  - \<sqm-tax-and-cash>
  - \<sqm-user-info-form>

## [2.1.4] - 2026-03-23

### Fixed

- \<sqm-empty>
  - Fix image upload not clearing on sqm-empty

## [2.1.3] - 2026-03-16

### Fixed

- Now using correct property name for "beneficiaryTaxPayerId" on tax form

## [2.1.2] - 2026-03-09

### Fixed

- \<sqm-big-stat>
  - Fix expired rewards query reading `prettyAssignedCredit` instead of `prettyExpiredCredit`
  - Fix cancelled rewards query reading `prettyAssignedCredit` instead of `prettyCancelledCredit`
  - Fix earned rewards balance calculation to use sum of `totalAssignedCredit` and `totalPendingCredit`

## [2.1.1] - 2026-02-26

### Updated

- Bumped `@component-boilerplate` version

## [2.1.0] - 2026-02-19

### Updated

- \<sqm-rewards-table>
- \<sqm-referral-table>
  - Added new reward status based on state of payouts
    - Payment Processing

## [2.0.10] - 2026-01-27

### Fixed

- \<sqm-name-fields>
  - Remove `shadow: true` from name fields so that they can be picked up by shoelace form

## [2.0.9] - 2026-01-19

- \<sqm-portal-login>
  - Remove unused `registerCTA` prop

## [2.0.8] - 2026-01-06

- \<sqm-payout-status-alert>
  - Fix value of status demo data for content editor testing

## [2.0.7] - 2025-12-09

- \<sqm-tax-and-cash-dashboard-view>

  - Replaced sl-tooltip with custom sl-dropdown to handle clickable tooltip content
  - Added ICU string for text prop indirectTaxTooltipSupport

- \<sqm-tax-and-cash-dashboard>
  - Updated text prop indirectTaxTooltipSupport to handle ICU string

## [2.0.6] - 2025-12-05

### Changed

- \<sqm-name-fields>
  - Remove `shadow: true` from name fields so that they can be picked up by shoelace form

## [2.0.5] - 2025-12-02

### Changed

- \<sqm-user-info-form-view>
  - Fix bug that caused previously unset fields to be disabled

## [2.0.4] - 2025-11-20

### Changed

- \<sqm-payout-status-alert>
- \<sqm-tax-and-cash-dashboard>

  - Added more descriptive copy for the different reasons a payout may be on hold

- \<sqm-header-logo>
  - added optional props to fallback to text instead of an image for the logo

## [2.0.3] - 2025-11-12

### Added

- Added more valid parents for the following components
  - \<sqm-hero-image>
  - \<sqm-image>

## [2.0.2] - 2025-10-29

### Changed

- Changed `--sl-font-sans` token to point at `--sqm-primary-font` in `styles.ts`

## [2.0.1] - 2025-10-23

### Changed

- Removed applying v1 stylesheet in the case where `SquatchBrandingConfig` isn't set.

## [2.0.0] - 2025-10-22

### Added

- **Complete Theming System Overhaul**

  - New `BrandingConfiguration` TypeScript interface with comprehensive theming options
  - `parseBrandingConfig()` function for dynamic branding configuration parsing
  - Extensive CSS custom properties system for consistent theming across all components
  - Support for color shades, button configurations, form fields, widget sizing, and typography
  - New font loading system with Google Fonts integration via `insertFont()` functionality
  - Window message listeners for real-time branding configuration updates in editor environments

- **Enhanced Component Editor Support**

  - Editor state controllers for improved component editing experience
  - Component state management improvements across all widgets
  - Enhanced component placement and validation
  - Improved accessibility and user experience in content editor environments

- **New Development Dependencies**
  - Added `http-server` for local development
  - Updated `@raisins/stencil-docs-target` to version 1.3.0
  - Enhanced development tooling and documentation generation

### Changed

- **Major Version Bump**: `@saasquatch/mint-components` updated from 1.15.4 to 2.0.0
- **Global Styling Architecture**: Complete redesign of the global styles system for better theming support
- **Component API Enhancements**: All components now support the new centralized theming system
- **Template System**: Updated all component templates to work with the new theming configuration
- **TypeScript Definitions**: Expanded type definitions to support the new branding and theming capabilities

### Fixed

- **Component Integration**: Resolved issues with component state management and editor integration
- **Theming Consistency**: Fixed styling inconsistencies across components with the new unified theming system
- **Template Rendering**: Improved template rendering performance and reliability
- **Type Safety**: Enhanced TypeScript type definitions for better development experience

### Breaking Changes

- **Theming System**: Complete overhaul of the component theming system

  - Old theme variables and custom CSS may need to be updated to work with the new CSS custom properties system
  - Components now rely on the centralized `BrandingConfiguration` for styling
  - Direct styling overrides may need to be migrated to the new theming API

- **Global Styles**: Restructured global styles architecture

  - Components now use CSS custom properties instead of traditional CSS variables
  - Font loading system has been redesigned with new APIs
  - Global style initialization now requires the new branding configuration system

- **Component APIs**: Enhanced component state management

  - Editor state controllers introduced for all components
  - Component placement validation has been improved
  - Some internal component APIs have been restructured for better editor integration

- **Dependencies**: Updated core dependencies
  - Development dependencies updated which may affect build processes

### Migration Notes

For users upgrading from 1.x to 2.0.0:

1. **Theming Migration**: Update any custom theming to use the new `BrandingConfiguration` interface
2. **CSS Updates**: Replace legacy CSS variables with the new CSS custom properties system
3. **Font Loading**: Update font loading to use the new `insertFont()` system if customizing fonts
4. **Editor Integration**: Update any custom editor integrations to work with the new state controllers
5. **Build Process**: Review build configuration for compatibility with updated dependencies

This major release represents a significant advancement in the theming capabilities and editor experience of mint-components, providing a more robust and flexible foundation for component customization and integration.

## [1.15.5] - 2025-10-21

### Fixed

- \<sqm-portal-google-registration-form>
  - Fix terms checkbox slot to show on both form steps

## [1.15.4] - 2025-10-20

### Added

- \<sqm-portal-google-registration-form>

  - Enhanced two-step registration flow with improved validation
  - Added support for additional form fields in registration process

- \<sqm-name-fields>
  - Added optional prop

### Updated

- \<sqm-password-field>
- \<sqm-marketing-emails-checkbox>
- \<sqm-input-field>
- \<sqm-dropdown-field>
- \<sqm-checkbox-field>
  - Added google registration form to valid parents

## [1.15.3] - 2025-10-14

### Added

- \<sqm-portal-google-registration-form>
  - Added missing metadata to component
  - Added formData slot to base registration form view

## [1.15.2] - 2025-10-03

### Added

- \<sqm-payout-status-alert>
- \<sqm-tax-and-cash-dashboard>
  - Only show payout status alert if a reward has been redeemed and transferred

## [1.15.1] - 2025-09-29

### Added

- \<sqm-tax-and-cash>
  - fix general loading error message

## [1.15.0] - 2025-09-29

### Added

- \<sqm-payout-status-alert>
- \<sqm-tax-and-cash-dashboard>
  - Added W9 tax threshold limit functionality to `<sqm-payout-status-alert>` and `<sqm-tax-and-cash-dashboard>` components
  - Added new status `OVER_W9_THRESHOLD` to handle cases when users exceed $600 earnings threshold
  - Added new W9 tax form submission alert with configurable header and description text
  - Added support for W9 form requirement status in tax and cash dashboard

## [1.14.10] - 2025-09-23

### Fixed

- \<sqm-name-fields>
  - Add sqm-portal-google-registration-form as valid parent

## [1.14.9] - 2025-09-19

### Changed

- \<sqm-qr-code>
  - Fixed embedded image to use the sharelink instead of url blob

## [1.14.8] - 2025-09-08

### Added

- \<sqm-portal-register>
- \<sqm-portal-registration-form>
- \<sqm-lead-form>
  - Fixed canvas re-render error when adding non-form components to the forms

## [Unreleased]

## [1.14.7] - 2025-09-05

### Added

- \<sqm-lead-checkbox-field>
  - checkbox input to be used within the `formData` slot of \<sqm-lead-form>

### Changed

-\<sqm-checkbox-field>

- field now properly throws validation errors unless `checkboxOptional` is true

## [1.14.6] - 2025-08-27

### Added

- \<sqm-lead-form>
  - Submits user information to an assigned form key using the `formKey` prop
  - supports additional fields using the `formData` slot
- \<sqm-lead-input-field>, \<sqm-lead-dropdown-field>
  - text and dropdown input to be used within the `formData` slot of \<sqm-lead-form>

## [1.14.5] - 2025-07-30

### Changed

- \<sqm-coupon-code>
  - Added a 1 minute retry on fetching the coupon code if the fuel tank code fails to load due to a syncing error

## [1.14.4] - 2025-07-10

### Changed

- \<sqm-tax-and-cash>
  - Added new text props for label and confirmation modals on the docusign and banking info forms
    - new props:
      - `step3_modalTitle`
      - `step3_modalDescription`
      - `step3_modalButtonText`
      - `step4_beneficiaryAccountNameDescription`
      - `step4_modalTitle`
      - `step4_modalDescription`
      - `step4_modalButtonText`

## [1.14.3] - 2025-07-09

### Changed

- \<sqm-referral-table-rewards-cell>
- \<sqm-rewards-table-status-cell>
  - Fix incorrect conditional checking for PAYOUT_CONFIGURATION_MISSING rather than MISSING_PAYOUT_CONFIGURATION

## [1.14.2] - 2025-06-13

### Changed

- \<sqm-payout-status-alert>
  - Fix NPE when no impact.com account exists for the user

## [1.14.1] - 2025-06-10

### Changed

- \<sqm-payout-status-alert>
  - Hides alert if NEW_PAYEE_REVIEW is the only hold reason.

## [1.14.0] - 2025-06-02

### Added

- \<sqm-qr-code>
  - Adds the ability to share using a QR code

## [1.13.5] - 2024-05-30

- \<sqm-tax-and-cash-dashboard>
  - Changed direction of tooltip popover to prevent it from getting cut off

## [1.13.4] - 2025-05-27

### Updated

- \<sqm-titled-section>
  - Fix broken `uiType` on `label` prop

## [1.13.3] - 2025-05-22

### Changed

- \<sqm-portal-registration>
  - Added email opt-in slot to portal registration form

### Added

- \<sqm-portal-marketing-emails-checkbox>
  - checkbox to be used in the registration form to change the user's opt-in status
- \<sqm-portal-change-marketing>
  - checkbox to be used in the edit profile form to change the user's opt-in status

## [1.13.2] - 2025-04-03

### Changed

- \<sqm-instant-access-registration>
  - Include locale in user registration

## [1.13.1] - 2025-03-27

### Changed

- \<sqm-share-button>
  - Switch to treating share links as real links instead of calling `window.open` for better compatibility with WebViews in mobile apps.

## [1.13.0] - 2025-03-18

### Added

- \<sqm-portal-google-registration-form>
  - Contains a two step registration flow
  - Adds the ability to choose to register with a Google account
- \<sqm-portal-google-login>
  - Adds the ability to login with a Google account

## [1.12.0] - 2025-03-12

### Added

- \<sqm-widget-verification>
  - Adds a verification gate to a given slot, requiring a user passes a 2FA flow to view the component.

### Changed

- \<sqm-tax-and-cash>
  - Added a 2FA step required to update withdrawal settings.

## [1.11.1] - 2025-02-18

### Added

- \<sqm-referral-code>
  - Displays either the user's referral code for the program in scope or the promo code retrieved from the \<sqm-referral-codes> component
- \<sqm-referral-codes>
  - Parent component that supports displaying program promo codes for the following components when used as the parent:
    - \<sqm-referral-code>
    - \<sqm-share-button>
    - \<sqm-share-link>
- \<sqm-pagination>
  - pagination component for \<sqm-referral-codes>

### Changed

- \<sqm-empty>
  - Added default value for `emptyStateImage` prop.
- \<sqm-copy-text-view>
  - Added props to show notification text underneath component when text has been previously copied
- \<sqm-share-button>
  - Added support for displaying promo codes from the \<sqm-referral-codes> component

## [1.11.0] - 2024-11-25

### Changed

- \<sqm-tax-and-cash>
  - Replaced the DocuSign iframe with Comply Exchange.
  - Added property `step-3_exit-button`, which controls the text of the Exit button shown at the end of the Comply exchange form.

## [1.10.4] - 2024-11-20

### Fixed

- \<sqm-portal-verify-email>
  - Removed unused `verified` prop being passed to the view.
  - Updated demo props so component renders properly in the content editor.

## [1.10.3] - 2024-11-08

### Changed

- \<sqm-leaderboard>
  - Removed unused isEssentials prop

## [1.10.2] - 2024-10-29

### Changed

- \<sqm-user-info-form>

  - Removed hard coded widths and inline styling to ensure the view is responsive

- \<sqm-portal-container>

  - Added new `flexWrap` prop to optionally apply the flex-wrap css property

- \<sqm-leaderboard>

  - Added the following props:

    - width
    - rankSuffix
    - hideNames

  - New graphql queries that do not include the users names if `hideNames` is set to true
  - New anonymouse leaderboard code example to display in raisins widget editor.

- \<sqm-image>
  - added new `width` prop

## [1.10.1] - 2024-09-23

### Fixed

- \<sqm-logout-current-user>
  - Updated query to use `viewer` instead to prevent permission errors

## [1.10.0] - 2024-09-10

### Changed

- Added twitter-x icon
- Updated templates using `Tweet about us` copy to `Post about us on X`
- Updated stories using `Tweet about us` copy to `Post about us on X`
- Changed components:
  - \<sqm-share-button>
    - Updated medium value 'twitter' to use `twitter-x` icon and color to `#000000`

## [1.9.5] - 2024-07-04

### Updated

- `@saasquatch/component-boilerplate` package bump

## [1.9.4] - 2024-07-04

### Changed

- `@saasquatch/component-boilerplate` package bump
- \<sqm-leaderboard>
  - No longer batches leaderboard query to avoid the batch from failing when permissions are not set

## [1.9.3] - 2024-07-03

### Changed

- \<sqm-leaderboard>
  - Added required feature flag
- \<sqm-portal-footer>
  - Added required feature flag

## [1.9.2] - 2024-06-28

### Fixed

- \<sqm-banking-info-form>

  - Fixes issue with form selecting "Bank Account" as default payment method when editting banking information.

- \<sqm-user-info-form>
  - Added missing prop for terms and conditions link

## [1.9.1] - 2024-05-17

### Fixed

- \<sqm-portal-verify-email>
  - Logs out user if the verified user does not match the user in context
  - Protections to avoid oobCode verification entering a race-condition if multiple instances are rendered at the same time.

### Changed

- `@saasquatch/component-boilerplate` package bump
- `dom-context` package bump
- `dom-context-hooks` package bump

## [1.9.0] - 2024-05-27

### Added

- Added `input-base` css parts to inputs to the following components:

  - \<sqm-checkbox-field>
  - \<sqm-dropdown-field>
  - \<sqm-edit-profile>
  - \<sqm-input-field>
  - \<sqm-name-fields>
  - \<sqm-portal-change-password>
  - \<sqm-portal-forgot-password>
  - \<sqm-portal-login>
  - \<sqm-portal-profile>
  - \<sqm-portal-register>
  - \<sqm-portal-registration-form>
  - \<sqm-portal-reset-password>
  - \<sqm-banking-info-form>
  - \<sqm-user-info-form>
  - \<sqm-password-field>

- Added the following css parts to the `sqm-empty` component:
  - header-text
  - description-text

## [1.8.4] - 2024-05-07

### Updated

- `@saasquatch/component-boilerplate` package bump

## [1.8.3] - 2024-05-03

### Fixed

- \<sqm-user-info-form>
  - Fixed demo props for sqm-user-info-form when in a demo environment.

## [1.8.2] - 2024-05-02

### Added

- \<sqm-user-info-form>
  - Added support for billing fields in the user information form
- \<sqm-tax-and-cash>
  - Added support for billing fields

## [1.8.1] - 2024-04-10

### Fixed

- \<sqm-tax-and-cash>
  - Fix issue where a non-US user in a non-US brand would skip step 4 of the Tax and Cash form.

## [1.8.0] - 2024-04-10

### Changed

- \<sqm-big-stat>
  - Added new query to get a users payout balance
- \<sqm-divided-layout>
  - Added optional `contentAreaWidth` prop to override max with of content area
- \<sqm-edit-profile>
  - Added a cancel button
- \<sqm-referral-table>
  - Added new query to get a users impact tax details
  - Updated default template to use new ICU string and text props
- \<sqm-referral-table-rewards-cell>
  - New reward statuses for tax and cash
- \<sqm-referral-table-rewards-column>
  - Updated ICU strings to work with new reward statuses
- \<sqm-rewards-table-status-cell>
  - Added new reward statuses for tax and cash
- \<sqm-rewards-table>
  - Added new query to get a users impact tax details
  - Updated default template to use new ICU string and text props
- Added options prop to the following reward table columns
  - \<sqm-rewards-table-date-column>
  - \<sqm-rewards-table-note-column>
  - \<sqm-rewards-table-reward-column>
  - \<sqm-rewards-table-source-column>
  - \<sqm-rewards-table-status-column>

### Added

- Added the following components for new tax and cash functionality
  - \<sqm-user-info-form>
  - \<sqm-banking-info-form>
  - \<sqm-docusign-form>
  - \<sqm-indirect-tax-form>
  - \<sqm-payout-details-card>
  - \<sqm-tax-and-cash-dashboard>
  - \<sqm-tax-and-cash>

## [1.7.6] - 2024-03-05

### Changed

- Updated \<sqm-portal-footer> branding to algn with advocate launch.

## [1.7.5] - 2024-02-14

### Fixed

- Fixed bugs with error text not being shown in \<sqm-edit-profile> and \<sqm-portal-profile>

### Added

- Added new text prop(s) to the following components which previously contained hardcoded text:
  - \<sqm-edit-profile>
  - \<sqm-password-field>
  - \<sqm-popup-container>
  - \<sqm-portal-change-password>
  - \<sqm-email-verification>
  - \<sqm-portal-forgot-password>
  - \<sqm-portal-login>
  - \<sqm-portal-profile>
  - \<sqm-portal-register>
  - \<sqm-portal-registration-form>
  - \<sqm-portal-reset-password>
  - \<sqm-portal-verify-email>
  - \<sqm-share-button>

## [1.7.4] - 2024-02-09

### Fixed

- Added string trunctation to `sqm-logout-current-user` email to avoid overflow on long emails

### Updated

- `sqm-logout-current-user` updated to explicitly fetch the user's email

## [1.7.3] - 2024-02-06

### Updated

- `@saasquatch/component-boilerplate` package bump

## [1.7.2] - 2023-01-12

### Fixed

- Changed components:
  - \<sqm-share-link>
    - use DIRECT as the shareMedium of the sharelink

## [1.7.1] - 2023-01-12

### Fixed

- Changed components:
  - \<sqm-share-link>
    - Correctly uses the current engagementMedium when retrieving the sharelink

## [1.7.0] - 2023-01-08

### Added

- Added support for fraud referral moderation to multiple components

### Changed

- Changed components:
  - \<sqm-referral-table-status-cell>
    - Added optional `fraudStatus` enum prop
    - Added `statusSubText` string prop
  - \<sqm-referral-table-status-column>
    - Added `pendingReviewStatusText` string prop
    - Added `deniedStatusText` string prop
    - Added `pendingReviewStatusSubText` string prop
    - Added `deniedStatusSubText` string prop
  - \<sqm-referral-table-rewards-cell>
    - Added `deniedHelpText` string prop
  - \<sqm-referral-table-rewards-column>
    - Added support for `PENDING_REVIEW` and `DENIED` statuses in `statusText` string prop
    - Added support for `PENDING_REVIEW` and `DENIED` statuses in `statusLongText` string prop
    - Added `deniedHelpText` string prop
  - \<sqm-rewards-table-status-cell>
    - Added optional `fraudStatus` enum prop
    - Added `pendingReviewText` string prop
    - Added `deniedText` string prop
  - \<sqm-rewards-table-status-column>
    - Added support for `PENDING_REVIEW` and `DENIED` statuses in `statusText` string prop
    - Added support for `PENDING_REVIEW` and `DENIED` statuses in `statusLongText` string prop
    - Added `pendingReviewText` string prop
    - Added `deniedText` string prop
  - \<sqm-referred-registration>
    - Added a fraud check post-registration
    - A user will now not be given access if the referral created upon registration was deemed fraudulent

## [1.6.18] - 2024-01-03

### Added

- Added additional stat types to display user stats
- Changed components:
  - \<sqm-big-stat>
    - added new `/(userStats)/:statId` stat
      - Pulls the stat number from the user stats object
    - statId options:
      - "/userStats/traffic"
      - "/userStats/referrals"
      - "/userStats/conversions"
      - "/userStats/goals"
      - "/userStats/rewards"
      - "/userStats/widgetLoads"
      - "/userStats/revenue"
      - "/userStats/generatedRevenue"

## [1.6.17] - 2024-01-03

### Fixed

- Updated \<sqm-portal-email-verification> to allow editing of text in raisins

## [1.6.16] - 2023-09-12

### Changed

- Change powered by link

## [1.6.15] - 2023-08-24

### Updated

- Changed components:
  - \<sqm-task-card>
    - added new `hideButton` prop
      - Hides the CTA button on the task card

## [1.6.14] - 2023-08-23

### Updated

- Added new stat type
- Changed components:
  - \<sqm-big-stat>
    - added new `/traffic` stat
      - Uses the "traffic" stat on the user object
    - added new `/rewardsRedeemedWeek` stat
      - Gives a sum of rewards that have been fully redeemed by the user this week
    - added new `/rewardsRedeemedWeek` stat
      - Gives a sum of rewards that have been fully redeemed by the user this month
    - added new `/rewardsPending` stat
      - Gives a sum of the user's rewards that are currently pending

## [1.6.13] - 2023-08-02

### Fixed

- `@saasquatch/shoelace` update merged into master and published

## [1.6.12] - 2023-07-27

### Fixed

- \<sqm-big-stat>
  - `/referralsWeek` properly queries `this_week` instead of `this_month`

## [1.6.11] - 2023-06-14

### Changed

- Swap `@shoelace-style/shoelace` for `@saasquatch/shoelace` to fix tooltip and dropdown issues

## [1.6.10] - 2023-05-18

### Changed

- `@saasquatch/component-boilerplate` package bump

## [1.6.9] - 2023-05-16

### Changed

- Updated license copyright to be in line with SaaSquatch open-source policy.
- Updated all component’s uiName to snake case
- Changed components:
  - \<sqm-hero>
    - Updated background and secondary background’s uiWidget to background which supports color, Shoelace variables, and image uploads through Cloudinary
    - Added prop to set minimum container height
  - \<sqm-referral-card>
    - Added prop to remove the card’s border
    - Added prop to limit the container width
    - Added padding props
    - Updated referral card to autohide containers
  - \<sqm-share-link>, \<sqm-share-code>
    - Updated to use \<copy-text-view>
    - Added prop for copy button style and label
    - Added prop for text alignment

### Added

- Added Components:
  - \<sqm-coupon-code> displays a coupon code with copy functionality
    - Includes props to edit the error messages, copy button style and label, and text alignment
  - \<sqm-logout-current-user> displays the current logged in user’s email and provides a switch user link
  - \<sqm-instant-access-registration> adds the ability to register with just an email and no password
    - Includes a top and bottom slot
    - Includes props to edit background color, show and hide border, adjust padding, include name fields, edit field labels, and edit registration error messages
  - \<sqm-referred-registration>
    - Same as \<sqm-instant-access-registration> but for the friend experience
  - \<sqm-close-button> displays the close button on Popup Widgets
    - Includes prop to change the icon color
    - Styled to be in the top right of the first `position: relative;` parent container

## [1.6.8] - 2023-04-20

### Changed

- Updated license copyright to be in line with SaaSquatch open-source policy.

## [1.6.7] - 2023-03-30

### Changed

- Changed components:
  - \<sqm-hero-image>
    - Fix a bug that would sometimes cause the image to expand vertically forever when in an iframe.

## [1.6.6] - 2023-01-17

### Changed

- Changed components:
  - \<sqm-reward-exchange-list>
    - Added reward exchange component example to the rewards group
    - Bug fixed to restrict the size of the reward exchange option drop down

## [1.6.5] - 2022-11-29

### Changed

- Changed components:
  - \<sqm-referral-table>
    - additional data queried for use with `@saasquatch/paypal-components`
    - `h` function passed to renderCell functions to support rendering between two packages
  - \<sqm-rewards-table>
    - additional data queried for use with `@saasquatch/paypal-components`
    - `h` function passed to renderCell functions to support rendering between two packages

## [1.6.4] - 2022-10-05

### Changed

- Changed components:
  - \<sqm-divided-layout>
    - Added `box-sizing: border-box` and `overflow-x: clip` to the root container element to remove horizontal scrollbar on mobile devices
  - \<sqm-edit-profile>
    - Added missing `)` to the end of CSS variable
  - \<sqm-empty>
    - Changed padding from `xxxx-large` to `large`
    - Fixed the name of the exported class to accurately reflect the name of the component
  - \<sqm-navigation-sidebar>
    - Updated view to display a hamburger menu when the screen size is 799px or less
    - Added `useNavigationSidebar` hook to automatically close the menu in mobile when navigating between routes
  - \<sqm-portal-container>
    - Added `box-sizing: border-box;` to container
  - \<sqm-portal-profile>
    - Replaced `<sqm-portal-container>` used in the view in order to change the flex direction of the name inputs when in mobile view.
    - Added missing margin bottom to the success alert
  - \<sqm-stat-container>
    - Added media query to hide the stats right border when the screen size is 430px or less.
  - \<sqm-hero>
    - Adding two column layout example for usage in the microsite/widget editor

## [1.6.3] - 2022-10-04

### Changed

- Added a countdown timer to \<sqm-portal-email-validation> that automatically checks if a user's email has been verified on another screen or device
  - User will be redirected to the \<sqm-portal-verify-email> success screen by default
- The Resend Email button in \<sqm-portal-email-validation> is now a text link
- Verified users that navigate to a path containing \<sqm-portal-verify-email> will now be properly redirected to the portal instead of seeing a failure screen
- Changed Components
  - \<sqm-portal-email-validation>
  - \<sqm-portal-verify-email>

## [1.6.2] - 2022-07-21

### Added

- Added Components:
  - \<sqm-portal-registration-form> component added to handle registration form submissions
  - Has all features of existing \<sqm-portal-register> but uses registration forms instead
    - Features include:
      - Pre-fill
      - Form Protection
      - Domain Blocking
  - \<sqm-header-logo> displays a logo and redirects participants when they click on it
    - Designed to be used in Microsite headers

### Changed

- replaced useValidationState with useRegistrationFormState for `<sqm-portal-registration-form>` and `<sqm-portal-register>`
- useRegistrationFormState allows passing loading, disabled, and initialData states in addition to validationErrors and network errors
- implemented useRegistrationFormState in the registration form slotted components to improve form loading and validation
  - `<sqm-password-field>`
  - `<sqm-name-fields>`
  - `<sqm-input-field>`
  - `<sqm-dropdown-field>`
  - `<sqm-checkbox-field>`
- Fixed missing null check on \<sqm-brand>
- Fixed `program-id` prop overwrite on \<sqm-share-code>
- Updated `--sqm-max-width` to be `100%`, this affects the \<sqm-hero> and the component will now be full width on larger screens
- Added [jsDocs](https://jsdoc.app/) to the following components to improve the editability experience in our new Raisins widget editor.
- Changed components:
  - \<sqm-checkbox-field>
  - \<sqm-divided-layout>
  - \<sqm-dropdown-field>
  - \<sqm-edit-profile>
  - \<sqm-form-message>
  - \<sqm-header-logo>
  - \<sqm-hero>
  - \<sqm-input-field>
  - \<sqm-name-fields>
  - \<sqm-navigation-sidebar-item>
  - \<sqm-navigation-sidebar>
  - \<sqm-password-field>
  - \<sqm-portal-change-password>
  - \<sqm-portal-email-verification>
  - \<sqm-portal-forgot-password>
  - \<sqm-portal-login>
  - \<sqm-portal-logout>
  - \<sqm-portal-profile>
  - \<sqm-portal-protected-route>
  - \<sqm-portal-register>
  - \<sqm-portal-registration-form>
  - \<sqm-portal-reset-password>
  - \<sqm-portal-verify-email>
  - \<sqm-program-menu>
  - \<sqm-route>
  - \<sqm-share-code>
  - \<sqm-user-name>

### Breaking Changes

- `showCountry` prop with `true` default replaced with `hideCountry` prop with `false` default for `<sqm-portal-profile>`
- `enableValidation` prop with `true` default replaced with `disableValidation` prop with `false` default for `<sqm-password-field>`
- `showPoweredBy` prop with `true` default replaced with `hidePoweredBy` prop with `false` default for `<sqm-portal-footer>`
- `enablePasswordValidation` prop with `true` default replaced with `disablePasswordValidation` prop with `false` default for `<sqm-portal-register>`
- `enablePasswordValidation` prop with `true` default replaced with `disablePasswordValidation` prop with `false` default for `<sqm-portal-registration-form>`

## [1.6.1] - 2022-06-09

### Changed

- Removed brand color application to `<a>` tags
- Update templates to portal templates to remove `<sqm-graphql-provider>`
- Update Referral, Loyalty and Mono widget templates for SSW launch
- Added [jsDocs](https://jsdoc.app/) to the following components to improve the editability experience in our new Raisins widget editor.
- Changed components:
  - \<sqm-big-stat>
  - \<sqm-brand>
  - \<sqm-card-feed>
  - \<sqm-divided-layout>
  - \<sqm-empty>
  - \<sqm-hero>
  - \<sqm-hero-image>
  - \<sqm-image>
  - \<sqm-leaderboard>
  - \<sqm-leaderboard-rank>
  - \<sqm-popup-container>
  - \<sqm-portal-container>
  - \<sqm-portal-footer>
  - \<sqm-program-explainer>
  - \<sqm-program-explainer-step>
  - \<sqm-referral-card>
  - \<sqm-referral-table>
  - \<sqm-referral-table-date-column>
  - \<sqm-referral-table-rewards-column>
  - \<sqm-referral-table-status-column>
  - \<sqm-referral-table-user-column>
  - \<sqm-reward-exchange-list>
  - \<sqm-rewards-table>
  - \<sqm-rewards-table-date-column>
  - \<sqm-rewards-table-note-column>
  - \<sqm-rewards-table-source-column>
  - \<sqm-rewards-table-status-column>
  - \<sqm-route>
  - \<sqm-router>
  - \<sqm-scroll>
  - \<sqm-share-button>
  - \<sqm-share-code>
  - \<sqm-share-link>
  - \<sqm-stat-container>
  - \<sqm-tab>
  - \<sqm-table-cell>
  - \<sqm-table-row>
  - \<sqm-tabs>
  - \<sqm-task-card>
  - \<sqm-text>
  - \<sqm-timeline>
  - \<sqm-timeline-entry>
  - \<sqm-titled-section>
  - \<sqm-user-name>

## Breaking Changes

- `showLabels` props with `true` default replaced with `hideLabels` prop with `false` default for `<sqm-referral-table>` and `<sqm-rewards-table>`

## [1.6.0] - 2022-05-09

### Changed

- Update portal components to use managed identity v2 error responses
- \<sqm-portal-forgot-password>
  - clear success message on re-send
- \<sqm-portal-email-verification>
  - clear success message on re-send
- \<sqm-portal-reset-password>
  - handle network failure of reset password mutation

## [1.5.5] - 2022-04-21

- Fixed grapesJs from build by removing window.location.origin from stencil build file
  - Grapes was broken in the previous build

## [1.5.4] - 2022-04-13

### Changed

- Changed Component:
  - /<sqm-leaderboard>
    - Now supports a top point earners leaderboard, `topPointEarners`
    - Added a `programId` prop to overwride program context
      - If an empty string is passed, then a global leaderboard is displayed
    - Max number of leaderboard rows displayed is now configurable via prop but defaults to 10
  - /<sqm-leaderboard-rank>
    - Now supports rank from top point earners leaderboard
    - Added a `programId` prop to overwride program context
      - If an empty string is passed, then a global leaderboard rank is displayed
  - /<sqm-reward-exchange-list>
    - Updated `not-available-error` default value to fix issue with error message fallback in ICU message

## [1.5.3] - 2022-03-31

### Added

- Input component added for use in \<sqm-portal-register>
- Added Component:
  - \<sqm-input-field>
    - Required by default but can be optional with the `field-optional` prop
    - Field label and error message are configurable by prop
    - Best used in `formData` slot inside \<sqm-portal-register>
    - Form field name can be customized with the `field-name` prop
      - `field-name` must be a unique string and is submitted as the key to the value submitted
        - For example, with `field-name` set to `businessName` the result is `{"businessName":"SaaSquatch"}`
      - An error is displayed if `field-name` prop is not included
    - Input type can be customized with the `field-type` prop
      - Supports `text`, `tel`, and `date` as types

### Changed

- Changed Components:
  - \<sqm-dropdown-field>
    - An error is now displayed if `dropdown-name` prop is not included
    - `dropdown-required` prop deprecated, must use `dropdown-optional` instead
      - Field is still required by default
  - \<sqm-checkbox-field>
    - Error is now displayed if `checkbox-name` prop is not included
    - `checkbox-required` prop deprecated, must use `checkbox-optional` instead
      - Field is still required by default
  - \<sqm-referral-iframe>
    - Updated fail fast state text

## [1.5.2] - 2022-03-08

### Changed

- Changed Components:
  - \<sqm-portal-login>
    - Enforce that nextPage redirects are relative
  - \<sqm-portal-reset-password>
    - Enforce that nextPage redirects are relative
  - \<sqm-portal-verify-email>
    - Enforce that nextPage redirects are relative

## [1.5.1] - 2022-03-03

### Added

- Checkbox and dropdown components added for use in \<sqm-portal-register>

- Added Components:
  - \<sqm-checkbox-field>
    - Required by default but can be optional
    - Allows for a link in checkbox text to support behaviour like linking out to terms and conditions
    - All text is configurable by prop
    - Best used in the register components `terms` or `formData` slots
    - Form field name can be customized with the `checkbox-name` prop
  - \<sqm-dropdown-field>
    - Required by default but can be optional
    - Dropdown options are \<sl-menu-items>
    - All text is configurable by prop
    - Best used in the register components `formData` slot
    - Form field name can be customized with the `dropdown-name` prop

## [1.5.0] - 2022-02-23

### Added

- Added Components:
  - \<sqm-brand>
    - Takes in a brand colour via prop and creates a colour palette from it.
    - Sets shoelace colour variables from brand palette for child components
    - Takes in a brand font and applies it to child components
  - \<sqm-card-feed>
    - Applies a masonry style grid to child components (created for sqm-task-card)
    - Child width and gap between children is configurable
  - \<sqm-program-explainer>
    - Designed to wrap \<sqm-program-explainer-step>
    - Adds header and footer sections
    - Text (titles and descriptions) and colours (background and text) are configurable
  - \<sqm-program-explainer-step>
    - Card to explain part of a customers program
    - Icon, background colour, text colour, title and description text are configurable
    - Image can be used instead of an icon, image url is configurable by prop
  - \<sqm-reward-exchange-list>
    - Allows users to exchange rewards configured by Tenant level reward exchange rules
    - Includes props for complete text editability
    - Has a 4 step process, select exchange rule, select reward, confirm exchange, exchanged
  - \<sqm-rewards-table>
    - Displays a table of users rewards with help from column and cell components
    - Program Id prop specifies from which programs to show rewards for, defaults to program context but shows rewards globally if no program is provided through prop or context
    - Column titles are shown by default but can be hidden via prop
    - 4 rewards are shown per page by default but is customizable via prop
    - Mobile responsive functionality
    - Includes props for mobile and table breakpoints, which trigger mobile friendly views
    - Includes prop to hide column titles in mobile view
    - \<sqm-rewards-table-date-column>
      - Displays reward dates in a column using the \<sqm-rewards-table-date-cell>
      - Includes prop to configure what date to show (date given, expires, canceled, redeemed, scheduled for)
      - Includes prop to configure column title text
    - \<sqm-rewards-table-date-cell>
      - Displays reward date
    - \<sqm-rewards-table-reward-column>
      - Displays rewards in a column using the \<sqm-rewards-table-rewards-cell>
      - Includes prop to configure column title and other text
    - \<sqm-rewards-table-rewards-cell>
      - Displays the amount and type of a reward
      - Displays how much of the reward is available/redeemed
    - \<sqm-rewards-table-source-column>
      - Displays reward sources in a column using the \<sqm-rewards-table-source-cell>
      - Includes props to configure text elements used in the source cell
      - Includes prop to configure column title
    - \<sqm-rewards-table-source-cell>
      - Displays the source of a reward (Program/Automated, Manual, Referral, Reward Exchange)
    - \<sqm-rewards-table-status-column>
      - Displays reward statuses in a column using the \<sqm-rewards-table-status-cell>
      - Includes props to configure reward status text
      - Includes prop to configure column title
      - Displays associated status dates (date expires, date pending, etc)
    - \<sqm-rewards-table-status-cell>
      - Displays the status of a reward along with status information (expiry or pending date, etc)
    - \<sqm-rewards-table-customer-note-column>
      - Includes prop to configure column title
      - Displays a rewards customer note using the \<sqm-rewards-table-customer-note-cell>
    - \<sqm-rewards-table-customer-note-cell>
      - Displays a rewards customer note
  - \<sqm-task-card>
    - Displays Tasks which correspond to program goals for users to complete
    - Tasks can be one time, repeatable, or finite repeatable, configurable by prop
    - Users progress comes from custom field or program goal, configured by prop
    - Goal value is configurable by prop
    - Includes prop to disable cards outside of an activities duration and show an expiry during, default is no duration (always available)
    - Includes prop to hide cards outside of an activities duration, default is no duration (always displayed)
    - Includes props for text configuration like card title, reward amount/unit, description, CTA button text
    - Includes CTA button to redirect users to where they need to complete the task (new tab or existing tab), route is configurable via prop
    - CTA link can open in a new tab or redirect on the current tab, configurable by prop
    - Can send an event to SSQT and refresh the widget when a user clicks the CTA, event is configurable via prop
    - Progress bar is hidden or shown by prop, hidden by default
    - Includes text showing how many times a user has completed a task if repeatable, text is configurable
  - \<sqm-timeline>
    - Wraps several \<sqm-timeline-entry> to create a program timeline
    - Includes prop to select between a brand colour cirle or gift icon for each entry
    - Links entry's together with a brand colour line
    - \<sqm-timeline-entry>
      - Displays a step of a program
      - Configurable text props for reward, unit, description and icon
  - \<sqm-empty>
    - A reusable empty state component to be slotted into parent components like our tables, leaderboard or reward exchange
    - Includes props to configured image, heading and description
    - Uses `empty` slot
  - \<sqm-tabs>
    - Wraps \<sqm-tab> components to create a collection of tabs
    - Similar to shoelace tabs
    - Placement can be configured to be left, right, bottom, top
    - Pulls headers from child \<sqm-tab> and displays them
  - \<sqm-tab>
    - Wraps a slotted content to be a member of the \<sqm-tabs> component
    - Has a header prop to configure the label displayed by \<sqm-tabs>
  - \<sqm-referral-card>
    - Takes two slots and displays them within a card
    - Slots are named `left` and `right`
    - Vertical alignment can be configured by a prop, defaults to `start` but options for `center` and `end` also available
  - \<sqm-image>
    - Displays an image configured with an `imageUrl` prop
    - Aligned can be `left`, `center` or `right`, defaults to `center` but is configurable by prop
    - A min height can be configured by prop
    - A background colour can be configured by prop
  - \<sqm-hero-image>
    - Displays image and text in two configuration
      - Overlay or column, defaults to overlay
    - Background and text colour are configurable via prop
    - A CTA button can be optionally shown
      - Text, link and behaviour (open in new or same tab) are configurable via prop
    - All text is configurable by props
    - Text and Image padding are configurable via prop
  - \<sqm-scroll>
    - A button that scrolls users to an element in the widget
    - Can scroll by id or tag
    - Visual props mirror that of sl-button

### Changed

- Changed Components:
  - \<sqm-big-stat>
    - Added hook functionality to query custom fields
    - Hooks now returns value (number) and statValue (string)
    - Added loading state into the hook
  - \<sqm-leaderboard>
    - Now the viewing user is shown by default, can be disabled via prop
      - If they are in the leaderboard they are highlighted, else they are displayed below the top 10
    - Updated default empty state
    - Added prop to customized anonymous user fallback
  - \<sqm-portal-container>
    - Added max width prop, defaults to 100%
    - Added prop to center children
    - Added display prop, options are grid or flex but defaults to grid
  - \<sqm-referral-table>
    - Added new default empty state
    - Changed default per page value from 3 to 4
    - Added mobile and tablet responsive functionality
    - Added props for mobile and table breakpoints, which trigger mobile friendly views
    - Added prop to hide column titles in mobile view
  - \<sqm-share-button>
    - Added default button colours and icons for all share mediums
    - Added border radius prop
    - Added background colour prop
    - Added text colour prop
  - \<sqm-share-code>
    - Sends a "USER_REFERRAL_PROGRAM_ENGAGEMENT_EVENT" analytic with "DIRECT" share medium event on copy code click
  - \<sqm-share-link>
    - Sends a "USER_REFERRAL_PROGRAM_ENGAGEMENT_EVENT" analytic with "DIRECT" share medium event on copy link click
  - \<sqm-titled-section>
    - Added prop to configure text alignment, left, center or right, defaults to left
  - \<sqm-hero>
    - Added default background colour which matches the previous `--sqm-portal-background` colour
  - \<sqm-text>
    - Added styling for subtitle (`sub`) elements

## [1.4.2] - 2022-01-14

### Changed

- Added ability to include slotted content on \<sqm-portal-register> using `slot="terms"`
  - Slotted content is displayed above the registration button

## [1.4.1] - 2021-01-17

### Fixed

- Fixed broken WhatsApp icon by updating the version of bootstrap icons from 1.2.0 to 1.7.2

## [1.4.0] - 2021-12-09

### Changed

- Updated version of component-boilerplate to prevent rare case of user context being deleted during register
- Updated version of component-boilerplate to support new registration, password reset, and verify requests
- Changed components:
  - \<sqm-portal-email-verification>
    - Added prop to customize what page a user is redirected to from their verify email, defaults to /verifyEmail
  - \<sqm-portal-forgot-password>
    - Added prop to customize what page a user is redirected to from their password reset email, defaults to /resetPassword
    - Added prop to customize the login button redirection path, defaults to /login
  - \<sqm-portal-login>
    - Added prop to customize the register button redirection path, defaults to /register
    - Added prop to customize the forgot password text link redirection path, defaults to /forgotPassword
  - \<sqm-portal-register>
    - Added prop to customize the login button redirection path, defaults to /login
    - Added prop to customize what page a user is redirect to from their initial verify email, defaults to /verifyEmail
  - \<sqm-portal-reset-password>
    - Added prop to customize what path users are redirected to when oobcode validation fails, defaults to /
  - \<sqm-portal-verify-email>
    - Added prop to customize what path users are redirected to when oobcode validation fails, defaults to /
  - \<sqm-big-stat>
    - Added program ID prop to optionally be used instead of the default program context

## [1.3.0] - 2021-11-08

### Changed

- Changed components:
  - \<sqm-share-button>
    - Exported "icon" part so it can be customizable in the future
  - \<sqm-portal-change-password>
    - Changed sl-button in modal to be of type "primary" instead of "default"
    - Swapped location of cancel and change password buttons
    - Added padding between fields
    - Changed hardcoded text into customizable props
    - Changed password field input default label to "New Password"
  - \<sqm-portal-profile>
    - Changed hardcoded text into customizable props
    - Added padding text below header
  - \<sqm-portal-reset-password>
    - Changed hardcoded text into customizable props
    - Changed password field input default label to "New Password"
  - \<sqm-portal-register>
    - Changed hardcoded text into customizable props
    - Changed formData slot to add custom inputs to the top of form instead of the bottom
    - Fixed bug causing the correct error validation message from being shown
  - \<sqm-portal-email-verification>
    - Changed hardcoded text into customizable props
  - \<sqm-portal-verify-email>
    - Fixed bug causing users to get stuck if no userIdent existed when verifying their email

### Added

- Default affiliate portal templates now provided in [Stencilbook](https://mint-components.stencilbook.saasquat.ch)
  - Default Portal
  - Multi Program Portal
  - Lead Submit Portal
  - Portal Dashboard (program widget)
- New components added for default affiliate portals
  - \<sqm-portal-footer> Footer for providing FAQ, T&S, and support email
  - \<sqm-hero> One or two column landing page with an optional background
  - \<sqm-name-fields> First and last name inputs for registration which supports validation errors
  - \<sqm-referral-iframe> Renders an iFrame and passes users referral code as a UTM param named rsCode

## [1.2.1] - 2021-09-21

### Fixed

- demoData no longer breaking GrapesJS editability on all components
- \<sqm-big-stat> properly supports units with/without slashes
- \<sqm-big-stat> rewardBalance stat now uses format if included for the fallback value
- \<sqm-referral-table> dateScheduledFor bug fixed, deleted user bug fixed

### Added

- Filtered Credit and Integration reward count stats now available in \<sqm-big-stat>
  - formats:
  ```
  /(rewardsCountFiltered)/:statType([INTEGRATION|PCT_DISCOUNT|CREDIT]*)?/:unit((?!global)(?!PENDING)(?!CANCELLED)(?!EXPIRED)(?!REDEEMED)(?!AVAILABLE)[a-zA-Z0-9%]+)?/:status([PENDING|CANCELLED|EXPIRED|REDEEMED|AVAILABLE]*)?/:global?
  /(integrationRewardsCountFiltered)/:status([PENDING|CANCELLED|EXPIRED|REDEEMED|AVAILABLE]*)?/:global?
  ```
- \<sqm-share-button> loading states and hide text prop
- \<sqm-divided-layout> border customizable
- \<sqm-leaderboard> allows rank to be shown

### Removed

- menuLabel prop removed from \<sqm-program-menu>

## [1.2.0] - 2021-09-17

### Changed

- Changed components:
  - \<sqm-referral-table> can pull only classic referrals
  - \<sqm-referral-table> supports showing "Referred You" row
  - \<sqm-referral-table> supports additional props to override text values
  - \<sqm-referral-table> has default loading and empty slots
  - \<sqm-referral-table> pagination button labels are customizable
  - \<sqm-share-button> text slot (default slot) is hideable
  - \<sqm-big-stat> will return appropriate stats or error for "classic" program id. Height is inherited

## [1.1.1] - 2021-08-20

### Added

- Password field component with live validation
- Newly available component:
  - \<sqm-password-field>

## [1.1.0] - 2021-08-04

### Added

- New portal components and additional layout components
- Newly available components:
  - \<sqm-asset-card>
  - \<sqm-divided-layout>
  - \<sqm-form-message>
  - \<sqm-graphql-client-provider>
  - \<sqm-navigation-sidebar>
  - \<sqm-navigation-sidebar-item>
  - \<sqm-portal-change-password>
  - \<sqm-portal-container>
  - \<sqm-portal-email-verification>
  - \<sqm-portal-forgot-password>
  - \<sqm-portal-login>
  - \<sqm-portal-logout>
  - \<sqm-portal-profile>
  - \<sqm-portal-protected-route>
  - \<sqm-portal-register>
  - \<sqm-portal-reset-password>
  - \<sqm-portal-verify-email>
  - \<sqm-program-menu>
  - \<sqm-referral-table>
    - \<sqm-table-cell>
    - \<sqm-table-row>
    - \<sqm-referral-table-cell>
    - \<sqm-referral-table-date-cell>
    - \<sqm-referral-table-rewards-cell>
    - \<sqm-referral-table-status-cell>
    - \<sqm-referral-table-user-cell>
    - \<sqm-referral-table-column>
    - \<sqm-referral-table-date-column>
    - \<sqm-referral-table-rewards-column>
    - \<sqm-referral-table-status-column>
    - \<sqm-referral-table-user-column>
  - \<sqm-share-code>
  - \<sqm-stat-container>
  - \<sqm-text>
  - \<sqm-text-span>
  - \<sqm-titled-section>
  - \<sqm-user-name>

## [1.0.0-86] - 2021-05-20

### Added

- Initial release, components use stencil 2+, Sass mixins, and shoelace web components - https://shoelace.style
- Available components:
  - \<sqm-big-stat>
  - \<sqm-edit-profile>
  - \<sqm-leaderboard>
  - \<sqm-leaderboard-rank>
  - \<sqm-navigation-menu>
  - \<sqm-portal-frame>
  - \<sqm-route>
  - \<sqm-router>
  - \<sqm-share-button>
  - \<sqm-share-link>
  - \<sqm-form-message>
  - \<sqm-hook-story-container>
  - \<sqm-popup-container>
  - \<sqm-stencilbook>

[unreleased]: https://github.com/saasquatch/program-tools/compare/mint-components@2.1.11...HEAD
[2.1.11]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.11
[2.1.10]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.10
[2.1.8]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.8
[2.1.7]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.7
[2.1.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.6
[2.1.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.5
[2.1.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.4
[2.1.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.3
[2.1.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.2
[2.1.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.1
[2.1.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.1.0
[2.0.10]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.10
[2.0.9]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.9
[2.0.8]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.8
[2.0.7]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.7
[2.0.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.6
[2.0.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.5
[2.0.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.4
[2.0.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.3
[2.0.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.2
[2.0.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.1
[2.0.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%402.0.0
[1.15.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.15.5
[1.15.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.15.4
[1.15.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.15.3
[1.15.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.15.2
[1.15.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.15.1
[1.15.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.15.0
[1.14.10]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.10
[1.14.9]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.9
[1.14.8]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.8
[1.14.7]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.7
[1.14.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.6
[1.14.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.5
[1.14.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.4
[1.14.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.3
[1.14.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.2
[1.14.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.1
[1.14.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.14.0
[1.13.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.13.5
[1.13.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.13.4
[1.13.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.13.3
[1.13.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.13.2
[1.13.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.13.1
[1.13.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.13.0
[1.12.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.12.0
[1.11.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.11.1
[1.11.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.11.0
[1.10.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.10.4
[1.10.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.10.3
[1.10.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.10.2
[1.10.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.10.1
[1.10.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.10.0
[1.9.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.9.5
[1.9.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.9.4
[1.9.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.9.3
[1.9.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.9.2
[1.9.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.9.1
[1.9.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.9.0
[1.8.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.8.4
[1.8.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.8.3
[1.8.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.8.2
[1.8.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.8.1
[1.8.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.8.0
[1.7.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.6
[1.7.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.5
[1.7.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.4
[1.7.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.3
[1.7.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.2
[1.7.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.1
[1.7.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.7.0
[1.6.18]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.18
[1.6.17]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.17
[1.6.16]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.16
[1.6.15]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.15
[1.6.14]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.14
[1.6.13]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.13
[1.6.12]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.12
[1.6.11]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.11
[1.6.10]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.10
[1.6.9]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.9
[1.6.8]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.8
[1.6.7]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.7
[1.6.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.6
[1.6.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.5
[1.6.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.4
[1.6.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.3
[1.6.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.2
[1.6.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.1
[1.6.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.6.0
[1.5.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.5.5
[1.5.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.5.4
[1.5.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.5.3
[1.5.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.5.2
[1.5.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.5.1
[1.5.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.5.0
[1.4.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.4.2
[1.4.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.4.1
[1.4.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.4.0
[1.3.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.3.0
[1.2.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.2.0
[1.1.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fmint-components%401.1.1
