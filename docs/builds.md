# Builds

The app compiles its libraries together with its own code:

```sh
npx nx build marketplace
npx nx serve marketplace
```

`serve` uses Angular's own `@angular/build:dev-server`, which is esbuild and Vite with no webpack. Don't switch to `@nx/angular:dev-server`. It needs `@angular-devkit/build-angular`, which brings in webpack.

## How long everything takes

Measured on December 23, 2026, with 162 libraries, about 617,000 lines and 10,800 tests, on a laptop with 16 cores and a virus scanner. Nothing is cached unless it says so.

|                          | From source                  | Libraries first |
| ------------------------ | ---------------------------- | --------------- |
| Build                    | 23 s, or 53 s the first time | 1 min 16 s      |
| After editing the app    | about 23 s                   | 11 s            |
| After editing one domain | about 23 s                   | 18 s            |
| After editing an entity  | about 23 s                   | 14 s            |
| After editing the button | about 23 s                   | 19 s            |
| When nothing changed     | 2 s                          | 5 s             |

Lint takes 28 s and the tests take 6 min 41 s, both with nothing cached. These are single runs, except for the build from source. The edits only added a comment. A change to a public type that many use takes longer with libraries first, because everything that uses it is built again.

On CI, with 4 cores, 16 GB and nothing cached, this is what the Angular CLI (`build-legacy`, `serve-legacy`, `test-legacy`) and Vite take. It is the middle of 3 to 5 runs on December 23, 2026, with 707 libraries, and the most memory each needed:

|                                  | Angular CLI     | Vite           |
| -------------------------------- | --------------- | -------------- |
| Build                            | 301 s, 14.4 GB  | 174 s, 12.4 GB |
| Build again                      | 328 s, 14.4 GB  | 118 s, 10.7 GB |
| Dev server, until the page works | 313 s, 14.2 GB  | 50 s, 6.3 GB   |
| Dev server again                 | 286 s, 14.0 GB  | 23 s, 5.9 GB   |
| After editing a template         | 253 s, 14.5 GB  | 0.1 s, 6.5 GB  |
| All tests, on one machine        | 30 min, 14.5 GB | 22 min, 3.8 GB |

The CLI needs nearly all the memory these machines have, which makes it slower than on a laptop. The tests with the CLI are one complete run. Those with Vite are from before [test files shared a process](decisions/0030-tests-in-contexts.md), which takes another quarter off. Measure again with `npm run compare`.

CI spreads lint over 2 machines and the tests over 4, with [`tools/ci/shard.mjs`](../tools/ci/shard.mjs). Each run shows the seconds of every job in its summary, and nothing is shared between the jobs.

So neither way is always faster. From source is the default because it takes the same time whatever you change, starts sooner on an empty machine such as CI, and needs no second process next to the dev server. [Decision 28](decisions/0028-one-library-per-area.md) has the numbers from when there were 1,819 libraries.

## The first download

The build fails when the first download is over 720 kB before compression, and warns from 680 kB. On December 23, 2026 it was 538 kB, 145 kB compressed.

Pages, widgets and fields are downloaded when a market shows them. Their names are not: each area lists its domains, widgets and actions in `libs/<area>/registration`, and the app has all of them from the start. With about 290 widgets that is 18 kB, so seven times as many would take about 110 kB more. That is what the room is for. Anything else that grows the first download needs a reason.

## Incremental builds

Nx can also build every library on its own and the app from the results. That isn't the default, but it is here to compare:

```sh
npx nx build-incremental marketplace
npx nx serve-incremental marketplace
```

Three settings make this work:

- Libraries are generated as buildable (`@nx/angular:ng-packagr-lite`).
- The app builds with `@nx/angular:application` and `--buildLibsFromSource=false`.
- `targetDefaults` in `nx.json` gives libraries `dependsOn: ["^build"]`, and lets their builds depend on the [types of the libraries below](decisions/0021-rebuild-only-when-types-change.md).

A buildable library can only import other buildable libraries. ESLint checks this too.

The dev server reads the libraries from `dist/libs`:

1. `^build` builds the libraries, or restores them from the cache.
2. The `watch-libs` target runs next to the server. When you edit a library, it rebuilds that library, and the ones that use it if its types changed.
3. The server sees the new output and reloads the page.

```mermaid
sequenceDiagram
  actor You
  participant Watch as watch-libs
  participant Dist as dist/libs
  participant Serve as Dev server
  You->>Watch: edit a part of listing
  Watch->>Dist: rebuild the library listing
  Dist-->>Serve: files changed
  Serve-->>You: page reloads
```

Two settings hold this together:

- `apps/marketplace/tsconfig.app.incremental.json` points `@marketplace/*` at `dist/libs`.
- Every library's `ng-package.json` sets `deleteDestPath: false`. Without it, a rebuild empties the library's output first and the server fails with "Cannot find module".

## Measuring

```sh
npm run measure                       # lint, tests, both ways to build and serve
npm run measure -- build --runs=5
```

It edits files and deletes `dist`, so use a clone of its own and close everything else. It measures with an Nx cache of its own: Nx shares one between all clones of a repository.

"Nothing cached" also means without the caches of the Angular CLI (`.angular`) and ng-packagr (`node_modules/.cache`), which `nx reset` leaves alone.

## Server rendering

Every route is rendered on the server for each request. The dev server does this as well. To run the production server:

```sh
npx nx serve-ssr marketplace    # http://localhost:4000
```

The server answers only the hosts listed in `security.allowedHosts` in `apps/marketplace/project.json`, and returns 400 for any other. Add your domain there before deploying.
