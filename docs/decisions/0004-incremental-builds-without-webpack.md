# 4. Incremental builds, without webpack

Status: changed by [28](0028-one-library-per-area.md): building from source is the default, and this is an option

## Context

Large Nx workspaces often build each library separately, so a change rebuilds only part of the app. Nx says this gains less with esbuild than it did with webpack.

Nx's own Angular dev server supports this setup but needs webpack's build package. Angular's dev server doesn't.

## Decision

- Every library is buildable, and both `build` and `serve` read libraries from `dist/libs`.
- `serve` uses `@angular/build:dev-server`. A `watch-libs` target next to it rebuilds the libraries you edit, which Nx's webpack-based server would otherwise do.
- Building and serving from source stays possible, so the two can be compared.

[Builds](../builds.md) explains how it works.

## Consequences

At today's size, incremental is slower from cold: 4.7 s against 1.4 s from source. After editing `boats/ui`, Nx rebuilt 4 of 15 projects. These are single runs on one machine. We expect incremental to pay off as the app grows, and need to measure it.

## Open question

Libraries build with `@nx/angular:ng-packagr-lite`. Angular's newer `@angular/build:library` could replace it and may be faster. We haven't tried it here.

## Sources

- [Nx: incremental builds for Angular](https://nx.dev/docs/kb/setup-incremental-builds-angular.md)
