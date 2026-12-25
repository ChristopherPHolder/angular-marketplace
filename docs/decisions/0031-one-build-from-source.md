# 31. One build, from source

Status: accepted. Replaces [4](0004-incremental-builds-without-webpack.md) and [21](0021-rebuild-only-when-types-change.md).

## Context

Every library could also be built on its own with the Angular CLI's tools. Nothing used that: the app is compiled from source with Vite. It took a `package.json`, an `ng-package.json`, an ESLint file and four TypeScript files per library, and an `ng-package.json` and a `README.md` per part. That was more than 20,000 of 62,800 files, all written from the plan.

## Decision

- The app compiles everything from source. Libraries aren't built or published.
- A library has a `project.json`, a `tsconfig.json` and a `README.md` that lists its parts. A part has only its code.
- What was the same in every library is said once: lint rules and selector prefixes in [`eslint.config.mjs`](../../eslint.config.mjs), and `sideEffects` in `libs/package.json`.
- Generated code says so in the first line of its `index.ts`.

## Consequences

- To publish a library one day, it needs a build of its own again.
- `npm run libraries` checks what the parts of a library use of each other, as before.
