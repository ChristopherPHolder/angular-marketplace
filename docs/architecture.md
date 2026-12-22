# Architecture

The app is thin and almost all code lives in libraries, following Nx's guidance on [folder structure](https://nx.dev/docs/kb/folder-structure.md) and [dependency rules](https://nx.dev/docs/kb/project-dependency-rules.md).

Libraries are grouped by **domain** first and **type** second: `libs/<domain>/<type>`, imported as `@marketplace/<domain>/<type>`. Each has two tags in its `project.json`, `scope:<domain>` and `type:<type>`. ESLint checks every import against both.

Code follows the [Angular style guide](https://angular.dev/style-guide). The reasons behind this structure are in the [decisions](decisions/README.md).

## Domains

These exist today. [The map](map.md) shows the plan that replaces them.

| Domain        | Holds                                      | May use                      |
| ------------- | ------------------------------------------ | ---------------------------- |
| `boats`       | Everything specific to boats               | `payments`, `auth`, `shared` |
| `horses`      | Everything specific to horses              | `payments`, `auth`, `shared` |
| `payments`    | The bag and checkout                       | `auth`, `shared`             |
| `auth`        | Sign-in, the current user, the route guard | `shared`                     |
| `shared`      | Code with no business meaning              | nothing else                 |
| `marketplace` | The app                                    | every domain                 |

`boats` and `horses` never import each other. When both need something, it moves to `payments`, `auth` or `shared`, but only once a second domain needs it.

`payments` doesn't know what it sells. A marketplace passes it a `BagItem`, so adding a third marketplace changes nothing in `payments`.

## Library types

```mermaid
flowchart TB
  app --> shell
  shell -. "import()" .-> feature
  feature --> ui & data-access
  ui --> util
  data-access --> util
```

| Type          | Holds                                                 | May use                                |
| ------------- | ----------------------------------------------------- | -------------------------------------- |
| `app`         | Header, top-level routes, providers                   | every type                             |
| `shell`       | A domain's routes, in a library named `feature-shell` | `feature`, `ui`, `data-access`, `util` |
| `feature`     | A page or use case; injects stores                    | `ui`, `data-access`, `util`            |
| `ui`          | Presentational components: inputs in, outputs out     | `ui`, `util`; never `HttpClient`       |
| `data-access` | State, API calls and guards                           | `data-access`, `util`                  |
| `util`        | Plain functions                                       | `util`                                 |

A feature may not import another feature. Nx's docs differ on this: one page allows it, [another](https://nx.dev/docs/guides/enforce-module-boundaries/tag-multiple-dimensions) doesn't. We take the strict version, because features that import each other can't be lazy-loaded or rebuilt separately. Features meet through routes instead.

`shell` is our addition to Nx's four types. It is the one place in a domain that knows all its features.

## Lazy loading

The app lazy-loads each domain's shell, and the shell lazy-loads each feature. Load shells and features only with `import()`: a static import puts them in the main bundle.

## Enforcement

The rules are the `depConstraints` in [`eslint.config.mjs`](../eslint.config.mjs). `nx lint` also fails on:

- circular dependencies between libraries
- a relative import into another library, instead of its `@marketplace/...` path
- an npm package that isn't in `package.json`
- `peerDependencies` out of step with a library's imports; `npx nx lint <library> --fix` updates them

A library's public API is its `src/index.ts`. Everything else is private to it.

## Adding a library

```sh
npx nx g @nx/angular:library libs/boats/feature-compare \
  --name=boats-feature-compare \
  --importPath=@marketplace/boats/feature-compare \
  --tags=scope:boats,type:feature \
  --prefix=boats
```

`nx.json` sets the rest: buildable, ESLint, SCSS and Vitest. A library without tags can't import anything, so don't leave them out.

A new domain also needs its own `scope:` line in `eslint.config.mjs`.

## When to split a library

There is no right number of libraries. [Nx suggests](https://nx.dev/docs/kb/project-size.md) splitting when different teams own the parts, or when unrelated tests keep running. Keep code together when it always changes together.
