# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Breaking:** the test suite now runs on the Node.js test runner (`node:test`) instead
  of Jest. The `jestConfig` export is removed.
- **Breaking:** `runProgramTests` takes a single options object and returns a promise.
- **Breaking:** step definitions are registered with the exported `Given`, `When` and
  `Then` functions when their module is imported, instead of being passed to
  `runProgramTests` as jest-cucumber `StepDefinitions`.
- **Breaking:** the package is now published as an ES module only and requires Node.js 24
  or later.
- **Breaking:** requires `@saasquatch/program-boilerplate` 5.
- A scenario now reports every undefined or ambiguous step at once.
- Replaced `faker` with `@faker-js/faker`.

### Added

- Set `SSQT_TEST_SUITE_LIVE_URL` to run the scenarios against a deployed program over
  HTTP instead of in-process.
- Fixture and assertion helpers: `getTestUser`, `updateTestUser`, `parseTestNumber`,
  `parseTestSegments`, `getIntrospectionTemplate`, `getIntrospectionErrors` and
  `assertIntrospectionErrors`.
- New built-in steps for referring relationships, referrer segments and event amounts.

### Removed

- Removed the `jest`, `ts-jest`, `jest-cucumber` and `glob` dependencies.

## [2.4.2] - 2023-04-20

### Changed

- Updated license copyright to be in line with SaaSquatch open-source policy.

## [2.4.1] - 2022-09-23

### Changed

- Updated CHANGELOG

## [2.4.0] - 2022-09-23

### Added

- Added a test step to set the program rules to arbitrary JSON

## [2.3.0] - 2022-09-21

### Added

- Added test support for edge condition triggers

### Changed

- Removed peer dependencies

## [2.1.2] - (2022-08-25)

### Added

- Added messages for all `assert` function calls to improve the debugging experience
  for failing tests
- Added README and CHANGELOG

### Changed

- Allow the `SCHEDULED` and `REWARD_SCHEDULED` triggers to be used with the program
  trigger step definition

### Fixed

- Fixed the `rules` and `template` variables of `World` being mutated across resets
- Fixed the time machine step incorrectly passing the time as a string to the program
  instead of as a number
- Fixed the segment-add step incorrectly including quotes in the added segments (`A"`
  instead of `A`)

[2.4.2]: https://github.com/saasquatch/picklesdoc/releases/tag/v2.4.2
[2.4.1]: https://github.com/saasquatch/picklesdoc/releases/tag/v2.4.1
[2.4.0]: https://github.com/saasquatch/picklesdoc/releases/tag/v2.4.0
[2.3.0]: https://github.com/saasquatch/picklesdoc/releases/tag/v2.3.0
[2.1.2]: https://github.com/saasquatch/picklesdoc/releases/tag/v2.1.2
