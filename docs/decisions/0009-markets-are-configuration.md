# 9. A market is configuration, not code

Status: accepted. Replaces [8](0008-marketplace-domains.md).

## Context

Decision 8 gave boats and horses their own folders of code. Every new market would need new libraries that mostly repeat the last one. The goal is an app that can sell anything, set up from the backend.

## Decision

- A **market** is a configuration sent by the backend: theme, catalog, layouts, ways of selling and rules.
- Boats and horses become two sample markets. No library is named after what it sells.
- If a market needs something special, it is a widget any market may use, such as `pedigree`.
- Configuration is data only. It is validated, and gaps are filled with defaults.

[The core](../core.md#configuration-what-a-market-is) shows how it works.

## Consequences

- A new market needs no release.
- Listing data is typed by the catalog at run time, so TypeScript can't check that a boat has a length. The catalog has to validate it.
- Horse visitors shouldn't download what only boats need. That now depends on loading each widget separately.

## Sources

- [Sharetribe: hosted and local configuration](https://www.sharetribe.com/docs/template/configuration/hosted-and-local-configurations/)
- [Sharetribe: extended data](https://www.sharetribe.com/docs/references/extended-data/)
