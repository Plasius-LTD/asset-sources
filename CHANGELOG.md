# Changelog

All notable changes to `@plasius/asset-sources` are documented here.

## Unreleased

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.11] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.10] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.9] - 2026-12-01

- Require tokenless GitHub OIDC publication, remove legacy bootstrap credentials and preserve the package-specific build and release checks.

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-11-29).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.8] - 2026-11-24

- **Added**
  - (placeholder)

- **Changed**
  - Enforce the required 80% statement and branch coverage gates for connector validation.

- **Fixed**
  - Validate provider descriptors, candidates, acquisition checkpoints and staged content before exposing connector results; redact complete URL-shaped provider text.

- **Security**
  - (placeholder)

## [0.1.7] - 2026-11-22

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.6] - 2026-10-25

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-25).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.5] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.4] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.3] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.2] - 2026-09-28

- Limit remote npm cache exports to disposable GitHub-hosted CI jobs so persistent runner cleanup cannot delay validated releases.

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - Refreshed the lockfile to remove the vulnerable Vitest toolchain dependency chain.
  - (placeholder)

## [0.1.1] - 2026-08-30

- Security: Pinned patched transitive npm dependencies to clear the current audit baseline.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.0] - 2026-08-30

- Added a fail-closed, version-`0.1.0`-only first-publication bootstrap that is
  available solely through `cd.yml` and the `production` environment, refuses
  an existing npm package, and is removed after trusted publishing is bound
  (`#3`).
- Phase-isolated immutable package validation from the OIDC publisher, pinned
  npm 11.6.2, and added fresh current-`main` fences before release mutation and
  npm publication.
- Corrected the trusted-publisher ADR to bind `@plasius/asset-sources` to the
  `Plasius-LTD/asset-sources` GitHub repository (`#3`).
- Added fail-closed provider source connector contracts, injected acquisition/staging/checkpoint ports, and deterministic disabled descriptors for Poly Haven, Kenney, Smithsonian Open Access, NASA, and Sketchfab.


[0.1.0]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.0
[0.1.1]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.1
[0.1.2]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.2
[0.1.3]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.3
[0.1.4]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.4
[0.1.5]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.5
[0.1.6]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.6
[0.1.7]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.7
[0.1.8]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.8
[0.1.9]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.9
[0.1.10]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.10
[0.1.11]: https://github.com/Plasius-LTD/asset-sources/releases/tag/v0.1.11
