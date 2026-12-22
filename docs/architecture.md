# Architecture

The app is thin and almost all code lives in libraries, following Nx's guidance on [folder structure](https://nx.dev/docs/kb/folder-structure.md) and [dependency rules](https://nx.dev/docs/kb/project-dependency-rules.md). Code follows the [Angular style guide](https://angular.dev/style-guide). The reasons behind this structure are in the [decisions](decisions/README.md).

## Layers

```mermaid
flowchart TB
  app["<b>App</b><br/>apps/marketplace: page and server"]
  areas["<b>Areas</b><br/>what people do: listing, search, purchase"]
  entities["<b>Entities</b><br/>what it is about: listing, order, seller"]
  core["<b>Core</b><br/>how it works: configuration, widgets, permissions<br/>with its fields, layouts and interactions"]
  ds["<b>Design system</b><br/>buttons, dialogs, tables"]
  toolkit["<b>Toolkit</b><br/>money, dates, ids"]
  sources["<b>Sources</b>, on the server<br/>where the data comes from"]
  app --> areas --> entities --> core --> ds --> toolkit
  app --> sources --> entities
```

Arrows are imports. A layer may import itself and every layer below it, never one above.

| Layer           | Folder                                             | Knows about                                                                         |
| --------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `app`           | `apps/marketplace`                                 | Everything. It mounts the areas, provides the services and holds the server         |
| `area`          | `libs/<area>/<domain>/<type>`                      | One thing people do. Never another area                                             |
| `entities`      | `libs/entities/<entity>/<type>`                    | One business object: its shape, how to load it and how to show it                   |
| `core`          | `libs/core/<mechanism>/<type>`                     | How the app works. It has no idea what a bag or a review is. See [core](core.md)    |
| `core`          | `libs/fields`, `libs/layouts`, `libs/interactions` | Pieces a market picks from: kinds of input, [layouts and behavior](layouts.md)      |
| `design-system` | `libs/design-system/<component>`                   | How things look. No markets, no translations: it takes every text as an input       |
| `toolkit`       | `libs/toolkit/<name>`                              | Small helpers without any look: money, dates, ids                                   |
| `sources`       | `libs/sources/<source>/<entity>`                   | One outside system. Only the server loads them, and the design system is off limits |

## Areas meet without importing each other

An order page shows a review form, but `orders` can't import `listing`. There are four ways across, all through [the core](core.md):

- a **widget** another area registered, placed by the market's layout
- an **action**, such as "add to bag", that one area offers and any area may ask for
- a **notification** that something happened
- a **route**

[Connections](connections.md) lists every one of them. Domains in the _same_ area may use each other's `data-access`.

## Library types

```mermaid
flowchart TB
  app -. "import()" .-> shell
  app -. "import()" .-> widget
  shell -. "import()" .-> feature
  feature & widget --> ui & data-access
  data-access --> contract
  ui & contract --> util
  data-access --> util
```

| Type          | Holds                                                               | May use                                      |
| ------------- | ------------------------------------------------------------------- | -------------------------------------------- |
| `shell`       | A domain's routes, in a library named `feature-shell`               | `feature`, `data-access`, `util`             |
| `feature`     | One page                                                            | `ui`, `data-access`, `util`                  |
| `widget`      | One block a market can place on a page, in all its designs          | `ui`, `data-access`, `util`                  |
| `ui`          | Components, directives and pipes. Never `HttpClient`                | `ui`, `util`                                 |
| `data-access` | State, requests and guards                                          | `data-access`, `contract`, `util`            |
| `contract`    | What a source has to deliver. Only types                            | `util`                                       |
| `source`      | An implementation of contracts for one outside system               | `source`, `contract`, `util`                 |
| `util`        | Types, abstract services and plain functions. For entities: `model` | `util`                                       |
| `testing`     | Fakes and sample data, for specs                                    | `testing`, `data-access`, `contract`, `util` |

A feature may not import another feature. Nx's docs differ on this: one page allows it, [another](https://nx.dev/docs/guides/enforce-module-boundaries/tag-multiple-dimensions) doesn't. We take the strict version, because features that import each other can't be lazy-loaded or rebuilt separately.

A `ui` library that needs a service that does real work asks for an abstract class from `util`. [How core libraries fit together](building.md#how-core-libraries-fit-together) explains it.

## Lazy loading

The app loads each domain's shell with `import()`, and the shell loads each page the same way. Widgets, layouts and fields are loaded when a market's configuration names them. A static import of any of these puts it in the main bundle for everyone.

The lists the app loads from are in `apps/marketplace/src/app/registry`. `npm run libraries` writes them.

## Enforcement

Every library carries tags in its `project.json`, and ESLint checks each import against all of them:

| Tag          | Example            | Checks                                                                                            |
| ------------ | ------------------ | ------------------------------------------------------------------------------------------------- |
| `layer:`     | `layer:area`       | Only downward                                                                                     |
| `scope:`     | `scope:listing`    | Areas don't import each other                                                                     |
| `type:`      | `type:feature`     | The table above                                                                                   |
| `mechanism:` | `mechanism:media`  | The part of the core. Only `account` may use `authentication`                                     |
| `origin:`    | `origin:generated` | Nothing. It says [the generator](../tools/generate/README.md) wrote the code and may overwrite it |

The rules are the `depConstraints` in [`eslint.config.mjs`](../eslint.config.mjs). `nx lint` also fails on:

- circular dependencies between libraries
- a relative import into another library, instead of its `@marketplace/...` path
- an npm package that isn't in `package.json`
- `peerDependencies` out of step with a library's imports
- reading the user agent, or a variable that all visitors on the server would share

`npm run libraries -- --check` is stricter: the import also has to be [in the plan](map.md). It is how we know that the plan and the code still agree.

A library's public API is its `src/index.ts`. Everything else is private to it.

## Adding a library

Add it to [`tools/map/map.json`](../tools/map/map.json), then run:

```sh
npm run map                               # check the plan and rewrite its docs
npm run libraries -- listing/questions    # create the files around the code
```

Don't use Nx's own generator here: it doesn't know the tags or the plan. [Building a library](building.md) covers what goes inside.

## When to split a library

There is no right number of libraries. [Nx suggests](https://nx.dev/docs/kb/project-size.md) splitting when different teams own the parts, or when unrelated tests keep running. Keep code together when it always changes together. We split finer than most teams would, [on purpose](decisions/0013-size.md).
