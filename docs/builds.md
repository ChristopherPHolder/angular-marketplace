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

`nx serve marketplace` uses Angular's own `@angular/build:dev-server` and always reads libraries from source, so editing any library hot-reloads the page.

Don't switch it to `@nx/angular:dev-server`. That one needs `@angular-devkit/build-angular`, which brings in webpack.
