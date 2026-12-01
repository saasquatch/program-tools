# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Breaking:** the package is now published as an ES module only. CommonJS consumers
  must migrate to ESM.
- **Breaking:** the minimum supported Node.js version is now 24.
- **Breaking:** `getLogger` throws on an unrecognized log level instead of falling back to
  `info`. Valid levels are those exported as `LOG_LEVELS` by `@saasquatch/logger`.
- **Breaking:** the internal `program-boilerplate` logger reads its level from
  `PROGRAM_LOG_LEVEL` (default `info`) and throws on an unrecognized level.
- **Breaking:** error responses no longer include the stack trace. The `message` field now
  holds the thrown error's message; the stack is logged only.
- Updated to `@saasquatch/logger` 4, `bson-objectid` 2 and TypeScript 7.
- Tests now run on the native Node.js test runner; linting and formatting use oxlint and
  oxfmt.

### Added

- `convertedTotalAmountPostDiscountInCurrencyFractionalUnit` on the `UserEvent` type.

### Removed

- **Breaking:** removed `setLogLevel`.
- Removed the unused `winston`, `typedoc`, `ts-node` and `source-map` dependencies.

### Fixed

- An error thrown by a requirement validation handler is now logged and returned as a
  JSON `500` response, like trigger and introspection errors.
- `safeJsonata` now logs the underlying JSONata error message instead of
  `[object Object]`.

## [3.7.4] - 2024-01-05

### Changed

- Added referralId to email mutations when rewardId is not present; this will attach the email to the referral.

## [3.7.1] - 2023-04-20

### Changed

- Updated license copyright to be in line with SaaSquatch open-source policy.

## [3.7.0] - 2023-01-17

### Added

- Added `getRewardUnitsFromJsonata` utility function for extracting reward units from a
  JSONata expression

## [3.6.1] - 2022-11-29

### Changed

- Boilerplate logger has been changed to use `@saasquatch/logger` instead of plain
  Winston

## [3.6.0] - 2022-09-21

### Added

- Added getUserCustomFieldsFromJsonata util to return custom fields being used by programs
- Added meetEdgeTriggerConditions util to check edge conditions of AFTER_USER_CREATED_OR_UPDATED trigger

## [3.5.11] - 2021-12-1

- Set default payload size limit to 1mb
- Added MAX_PAYLOAD_SIZE env var to allow easier configuration
- Fixes payload too large error that can occur during introspection

## [3.5.9] - 2021-10-20

### Added

- Added CHANGELOG.md
- Added referrer/referred emails to the email context query so they can be used in email templates

### Changed

### Removed

[unreleased]: https://github.com/saasquatch/program-tools/compare/%40saasquatch/program-boilerplate%403.7.1...HEAD
[3.7.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch/program-boilerplate%403.7.1
[3.7.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch/program-boilerplate%403.7.0
[3.6.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch/program-boilerplate%403.6.1
[3.6.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch/program-boilerplate%403.6.0
[3.5.11]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch/program-boilerplate%403.5.11
[3.5.9]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch/program-boilerplate%403.5.9
