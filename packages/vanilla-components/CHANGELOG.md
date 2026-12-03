# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]


## [1.4.3] - 2026-12-03

### Fixed

- `sqh-text-component` with `ismarkdown` enabled rendered `undefined` instead of its text. The 1.4.2 build bundled `marked` 1.x instead of the declared `marked` 4.x.

## [1.4.2] - 2026-11-03

### Changed

- Addressed ReDos vulnerability in `text-component`

- Removed unused devDependencies: `@formatjs/intl-utils`, `@stencil/utils`, `@types/clipboard`, `@types/faker`, `babel-core`, `babel-runtime`, `faker`, `uuid`, and `workbox-build`

## [1.4.1] - 2025-05-12

### Changed

- bump `@raisins/stencil-docs-target` to `1.1.1`

## [1.4.0] - 2024-09-10

### Changed

- Updated components & widget templates to use new X icon, color, and text copy.

- Changed component:
  -\<sqh-share-button-container>

## [1.2.9] - 2024-07-03

### Changed

- Feature enforcement docs added to poweredby prop

## [1.2.8] - 2023-03-05

### Changed

- Updated powered by link for advocate launch

## [1.2.7] - 2023-09-12

### Changed

- Change powered by link

## [1.2.6] - 2023-04-20

### Changed

- Updated license copyright to be in line with SaaSquatch open-source policy.

## [1.2.5] - 2022-09-28

### Changed

- Added "Mobile and Desktop" and "Desktop Only" options to WhatsApp share buttons
- Changed component:
  -\<sqh-share-button-container>

## [1.2.4] - 2022-06-08

### Changed

- Added [jsDocs](https://jsdoc.app/) to the following components to improve the editability experience in our new Raisins widget editor.
- Changed components:
  - \<sqh-close-button>
  - \<sqh-copy-button>
  - \<sqh-copy-link-button>
  - \<sqh-global-container>
  - \<sqh-image-component>
  - \<sqh-partner-stat-component>
  - \<sqh-referral-code>
  - \<sqh-referral-list>
  - \<sqh-reward-actions>
  - \<sqh-share-button-container>
  - \<sqh-stat-component>
  - \<sqh-stats-container>
  - \<sqh-text-component>

## [1.2.3] - 2022-03-22

### Changed

- \<sqh-referral-list> show-referrer prop now prevents referrer from being queried when set to "false"

[unreleased]: https://github.com/saasquatch/program-tools/compare/%40saasquatch%2Fvanilla-components%401.4.3...HEAD
[1.4.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.4.3
[1.4.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.4.2
[1.4.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.4.1
[1.4.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.4.0
[1.2.9]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.9
[1.2.8]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.8
[1.2.7]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.7
[1.2.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.6
[1.2.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.5
[1.2.4]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.4
[1.2.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.2.3
[1.0.14]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.14
[1.0.13]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.13
[1.0.12]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.12
[1.0.7]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.7
[1.0.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.6
[1.0.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.5
[1.0.3]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.3
[1.0.2]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.2
[1.0.1]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.1
[1.0.0]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%401.0.0
[0.0.123]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.123
[0.0.122]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.122
[0.0.121]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.121
[0.0.120]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.120
[0.0.119]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.119
[0.0.118]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.118
[0.0.117]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.117
[0.0.116]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.116
[0.0.115]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.115
[0.0.114]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.114
[0.0.113]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.113
[0.0.112]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.112
[0.0.111]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.111
[0.0.110]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.110
[0.0.109]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.109
[0.0.108]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.108
[0.0.107]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.107
[0.0.106]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.106
[0.0.105]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.105
[0.0.104]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.104
[0.0.103]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.103
[0.0.102]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.102
[0.0.101]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.101
[0.0.100]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.100
[0.0.99]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.99
[0.0.98]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.98
[0.0.97]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.97
[0.0.96]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.96
[0.0.95]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.95
[0.0.94]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.94
[0.0.93]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.93
[0.0.92]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.92
[0.0.91]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.91
[0.0.90]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.90
[0.0.89]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.89
[0.0.88]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.88
[0.0.87]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.87
[0.0.86]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.86
[0.0.85]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.85
[0.0.84]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.84
[0.0.83]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.83
[0.0.82]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.82
[0.0.81]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.81
[0.0.80]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.80
[0.0.79]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.79
[0.0.78]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.78
[0.0.77]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.77
[0.0.76]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.76
[0.0.75]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.75
[0.0.74]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.74
[0.0.73]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.73
[0.0.72]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.72
[0.0.71]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.71
[0.0.70]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.70
[0.0.69]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.69
[0.0.68]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.68
[0.0.67]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.67
[0.0.66]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.66
[0.0.65]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.65
[0.0.64]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.64
[0.0.63]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.63
[0.0.62]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.62
[0.0.61]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.61
[0.0.60]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.60
[0.0.59]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.59
[0.0.58]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.58
[0.0.57]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.57
[0.0.56]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.56
[0.0.55]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.55
[0.0.54]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.54
[0.0.53]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.53
[0.0.52]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.52
[0.0.51]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.51
[0.0.50]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.50
[0.0.49]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.49
[0.0.48]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.48
[0.0.47]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.47
[0.0.46]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.46
[0.0.45]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.45
[0.0.44]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.44
[0.0.43]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.43
[0.0.42]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.42
[0.0.41]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.41
[0.0.40]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.40
[0.0.39]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.39
[0.0.38]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.38
[0.0.37]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.37
[0.0.34]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.34
[0.0.33]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.33
[0.0.32]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.32
[0.0.31]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.31
[0.0.30]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.30
[0.0.29]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.29
[0.0.28]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.28
[0.0.27]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.27
[0.0.26]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.26
[0.0.25]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.25
[0.0.24]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.24
[0.0.23]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.23
[0.0.22]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.22
[0.0.21]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.21
[0.0.20]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.20
[0.0.19]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.19
[0.0.18]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.18
[0.0.17]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.17
[0.0.16]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.16
[0.0.15]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.15
[0.0.14]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.14
[0.0.13]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.13
[0.0.12]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.12
[0.0.11]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.11
[0.0.10]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.10
[0.0.9]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.9
[0.0.8]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.8
[0.0.6]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.6
[0.0.5]: https://github.com/saasquatch/program-tools/releases/tag/%40saasquatch%2Fvanilla-components%400.0.5
