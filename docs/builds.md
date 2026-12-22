# Builds

## Incremental builds

Every library has its own `build` target. `nx build marketplace` first builds the libraries, then builds the app against their output in `dist/libs`. Nx caches each one, so only changed libraries and the ones that depend on them are rebuilt.

Three settings make this work:

- Libraries are generated as buildable (`@nx/angular:ng-packagr-lite`).
- The app builds with `@nx/angular:application` and `buildLibsFromSource: false`.
- `targetDefaults` in `nx.json` gives builds `dependsOn: ["^build"]`.

A buildable library can only import other buildable libraries. ESLint checks this too.

## Building from source

The app can also compile every library itself, as a plain Angular CLI project would:

```sh
npx nx build marketplace --buildLibsFromSource=true --excludeTaskDependencies
```

At today's size this is faster from cold. Nx also [says](https://nx.dev/docs/kb/setup-incremental-builds-angular.md) that incremental builds gain less with esbuild than they did with webpack. We keep both so the two can be compared as the app grows.

## Dev server

`nx serve marketplace` is incremental too. It uses Angular's own `@angular/build:dev-server`, which is esbuild and Vite with no webpack, and reads the libraries from `dist/libs`:

1. `^build` builds the libraries, or restores them from the cache.
2. The `watch-libs` target runs next to the server. When you edit a library, it rebuilds that library and the ones that depend on it.
3. The server sees the new output and reloads the page.

```mermaid
sequenceDiagram
  actor You
  participant Watch as watch-libs
  participant Dist as dist/libs
  participant Serve as Dev server
  You->>Watch: edit listing/questions/ui
  Watch->>Dist: rebuild it and what depends on it
  Dist-->>Serve: files changed
  Serve-->>You: page reloads
```

Two settings hold this together:

- `apps/marketplace/tsconfig.app.incremental.json` points `@marketplace/*` at `dist/libs`.
- Every library's `ng-package.json` sets `deleteDestPath: false`. Without it, a rebuild empties the library's output first and the server fails with "Cannot find module".

**Known problem: undoing an edit in a library isn't shown.** Nx takes the earlier output from its cache, and those files keep the time they were first built. The dev server doesn't react to them. Save the file again with any other change, or restart. The branch `faster-rebuilds` fixes it.

To read the libraries from source instead, which doesn't have this problem:

```sh
npx nx serve marketplace --configuration=source
```

Don't switch to `@nx/angular:dev-server`. It needs `@angular-devkit/build-angular`, which brings in webpack.

## Measuring

```sh
npm run measure                       # lint, test, build and serve: cold, cached and after an edit
npm run measure -- build --parallel=8
```

It edits files and deletes `dist`, so use a clone of its own and close everything else. It measures with an Nx cache of its own: Nx shares one between all clones of a repository.

"Nothing cached" also means without the caches of the Angular CLI (`.angular`) and ng-packagr (`node_modules/.cache`), which `nx reset` leaves alone.

## Server rendering

Every route is rendered on the server for each request. The dev server does this as well. To run the production server:

```sh
npx nx serve-ssr marketplace    # http://localhost:4000
```

The server answers only the hosts listed in `security.allowedHosts` in `apps/marketplace/project.json`, and returns 400 for any other. Add your domain there before deploying.
