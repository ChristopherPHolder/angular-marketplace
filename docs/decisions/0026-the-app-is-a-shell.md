# 26. The app is a shell

Status: accepted

## Context

`apps/marketplace` had grown to 32,000 lines: 21,600 of the server, 4,700 of lists that say which widgets, pages and fields exist, and 4,100 of pages and services. All of it was one project. A new translation ran every test of the server, and a new widget changed a file that everybody else was changing too.

Nx says that "your application shell should be surprisingly thin", and that "a common target is the majority of your code in `libs/`, with `apps/` reduced to wiring".

## Decision

- **The app holds providers and routes**, the files that start it, its styles and the tests of the whole. Everything else is a library.
- **The server is a layer of its own**, `layer:server`. Its parts are in `libs/server/<name>`, each with a small public API and its own tests. `server.ts` puts them together.
- **An area brings its own server code** in `libs/<area>/server`, as one Fastify plugin. `npm run libraries` lists the plugins, so nobody edits the server to add one.
- **Each area says what it has.** A library per area lists its routes, widgets and actions, all with `import()`. The app lists only the areas.
- **What stands around the pages is a layer of its own**, `layer:shell`, in `libs/shell/<name>`: frames, menus, the start page, and how an area gets its address. It may use the core and the design system, and no area. The app passes it the list of areas.
- **Browser code can't import the server.** Lint checks it by layer for libraries, and by path for the app, which is one project with both sides in it. A test also looks for sentences of the server's code in the files that visitors download.

### Fewer types of library

Nx advises to "keep the number of library types low" and describes four. We looked at each of ours and asked what lint would lose without it:

| Type                                   | Why it stays, or not                                                                                                                            |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `feature`, `ui`, `data-access`, `util` | Nx's four                                                                                                                                       |
| `shell`                                | The only one that may load a `feature`, which keeps pages from importing each other                                                             |
| `widget`                               | May use the same as a feature, but nobody loads it by route. Without it, a domain's routes could load a widget as a page                        |
| `registration`                         | The only one that may load a shell **and** a widget. If a shell could, a domain's routes could show a widget as a page. Only the app may use it |
| `contract`                             | Only `data-access` and the server may use it, so no page depends on what a source delivers                                                      |
| `testing`                              | Keeps fakes out of what visitors download                                                                                                       |
| `server`                               | Keeps the server's code out of what visitors download. Nx suggests a tag of its own for this                                                    |
| `source`                               | **Gone.** It may use what `server` may, and `layer:sources` already says the rest                                                               |

### Pages that change together

A list and its detail page may share one feature library, with a route each. The domain says so in the plan: `"together": { "orders": ["orders", "order"] }`. Pages that people open separately, or that are large, keep a library of their own, because a shared one is also downloaded as one.

### Why the shell isn't one library

Its parts are downloaded at different times. The market's frame is in the first download, the frame for staff only comes with a page for staff, and the start page only at the start. Nx also refuses a library that is imported and loaded with `import()` at once, because it would end up in the first download. So whatever loads later is a library of its own.

### One library for all markets

The demo markets and their presets are one library, `libs/server/markets`. They are demo data with one owner, nothing depends on a single one of them, and they all change when the format changes. A company whose clients have teams of their own would give each market a library: a client's team then owns its folder, and a change to one market tests only that one. What all of them share, the format and the presets, would stay where it is.

What a market names, such as widgets, layouts and sources, is checked by tests of the app, because only the app knows everything that exists.

### Nothing in advance

`npm run libraries -- --check` fails for a library that nobody uses. Being used only by a test doesn't count. When we first counted, 47 of the 68 `ui` libraries of domains were imported by nobody.

## Where we differ from Nx, on purpose

- **One library per component of the design system.** _Not any more, see [28](0028-one-library-per-domain.md)._ Nx says: "You should not just go and create a library for each component. That's probably too much." For most teams it is. We measure what incremental builds do with many small libraries, and the design system is what most of them depend on.
- **Buildable libraries with esbuild.** Nx says that the time saved "may not warrant using incremental builds with Esbuild for Angular". That is the question this repo is for, so [both ways of building](../builds.md) keep working, and we compare them.

## Consequences

- A change to one part of the server runs the tests of that part and of what uses it.
- Many people can add widgets, pages and server code without touching the same file.
- There are more folders to know. The [map](../map.md) lists them.
- A rule that looks through dependencies, such as `notDependOnLibsWithTags`, can't be used for everything on the server: sessions are built on signing in, and everybody needs sessions. There, we check only what a library imports itself.

## Sources

- [Architecting Angular applications](https://nx.dev/blog/architecting-angular-applications), Juri Strumpflohner, Nx
- [Nx: folder structure](https://nx.dev/docs/kb/folder-structure.md)
- [Nx: dependency rules](https://nx.dev/docs/kb/project-dependency-rules.md)
- [Nx: project size](https://nx.dev/docs/kb/project-size.md)
- [Nx: tags in more than one dimension](https://nx.dev/docs/guides/enforce-module-boundaries/tag-multiple-dimensions)
- [Nx: incremental builds for Angular](https://nx.dev/docs/kb/setup-incremental-builds-angular.md)
