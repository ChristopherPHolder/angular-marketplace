# 1. One app on Nx's default Angular setup

Status: accepted

## Context

The repo should feel like a large enterprise Angular codebase, so people can judge how the tooling behaves at that size. It starts from two smaller apps, one for boats and one for horses.

## Decision

- One app, `apps/marketplace`, instead of one app per marketplace. A single large app is what makes builds and tests heavy.
- Nx's `angular-monorepo` preset with what it ships today: esbuild, Vitest, ESLint and Prettier.
- The latest Angular. TypeScript stays on the version Angular supports.
- No Vite plugin for Angular yet. This setup is the baseline that a later migration is compared with.

## Consequences

Boats and horses always ship together. Their code stays apart through lint rules (see [2](0002-domains-first-then-library-types.md)), not through separate deployments.

## Sources

- [Nx: project size](https://nx.dev/docs/kb/project-size.md)
- [Nx: folder structure](https://nx.dev/docs/kb/folder-structure.md)
