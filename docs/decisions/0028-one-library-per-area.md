# 28. One library per area

Status: accepted. Replaces the size of libraries from [13](0013-size.md), and changes [4](0004-incremental-builds-without-webpack.md) and [26](0026-the-app-is-a-shell.md).

## Context

We had 1,819 libraries, one for each type, page, widget and design system component. The median had 160 lines. Building them one by one took 30 to 39 minutes on CI. Compiling all of them together with the app took about one minute.

Most of that isn't compiling. Every library that is built, tested or linted starts the tools again. The design system's 94 components as one library took 19 s to test instead of 45, and 5 s to lint instead of 19.

It wasn't how people work either. [An area is about the right size for one team or a few](0012-areas-domains-and-core.md). Nobody owns one widget.

## Decision

What is one library, from the point of view of who works on it:

| Folder                                                                   | One library for                                                           | Because                                                                            |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `libs/<area>`                                                            | the whole area                                                            | One team works on it, and its domains share data and pages                         |
| `libs/selling`, `libs/studio`                                            | each domain                                                               | The two largest, with 24,000 and 19,000 lines and 13 domains each                  |
| `libs/entities`, `libs/core`                                             | each entity, each mechanism                                               | Everybody uses some of them. A change to one shouldn't reach those who use another |
| `libs/sources`                                                           | each outside system                                                       | A client connects some and not others                                              |
| `design-system`, `toolkit`, `fields`, `layouts`, `interactions`, `shell` | the whole folder                                                          | One owner, and what is in them is small                                            |
| `libs/server`                                                            | the whole server, with what each area does there in `server/areas/<area>` | It is one backend, and none of it may reach a browser                              |

That makes 162. The plan says so in `"libraries"` and `"split"` of [`map.json`](../../tools/map/map.json), so whatever we add follows the same rule.

- What used to be a library is a **part** of one, with an entry point of its own. It is still imported by its own path, and a widget still loads on its own.
- `npm run libraries` checks what the parts use of each other, because ESLint only sees libraries.
- `npm run libraries` fails, on CI too, when an area grows beyond 20,000 lines without being split, or is split with less than 15,000. Tests don't count.
- `tsconfig.base.json` has one path per library, with a `*` for its parts. TypeScript goes through that list again and again.
- A library is only rebuilt when [the types it uses change](0021-rebuild-only-when-types-change.md).
- **`build` and `serve` compile everything from source.** `build-incremental` and `serve-incremental` build the libraries first, for whoever wants to compare.

## Consequences

On a laptop with 16 cores, single runs:

|                                   | 1,819 libraries | 340, one per domain | 162, one per area |
| --------------------------------- | --------------- | ------------------- | ----------------- |
| Incremental build, nothing cached | 5.5 to 6 min    | 2 min 16 s          | 1 min 16 s        |
| After editing the app             | 15.5 s          | 11.5 s              | 10.6 s            |
| After editing one domain          | 19 s            | 14 s                | 18 s              |
| After editing an entity           | 41 s            | 15 s                | 14 s              |
| After editing the button          | 3 min 9 s       | 21.5 s              | 19 s              |
| After editing the toolkit         | 4 min 18 s      | 18 s                | 15 s              |
| Lint, nothing cached              | 3 min 49 s      | 56 s                | 28 s              |
| Tests, nothing cached             | 19 min          | 8 min 40 s          | 6 min 41 s        |

The edits only added a comment. From source, a build takes about 23 s after any edit.

On CI, on GitHub's standard machine with 4 cores and nothing cached, single runs except where there are two:

|                        | 1,819 libraries | 340        | 162        |
| ---------------------- | --------------- | ---------- | ---------- |
| Build from source      | 56 and 67 s     | 48 s       | 43 s       |
| Build, libraries first | 30 and 39 min   | 7 min 23 s | 4 min 26 s |
| Lint                   | 11 and 14 min   | 4 min 25 s | 1 min 59 s |
| Tests                  | 77 min          | 35 min     | 25 min     |

- An incremental build is faster than one from source after most edits. It is slower when nothing is cached, and after a change to a public type that many use: a new input of the button took 1 min 56 s with 340 libraries.
- `nx affected` is less precise: a change to one widget tests its whole area.
- Two teams in one area share a project. When that hurts, `"split": true` is one line.

## What else we looked at

- **Only the design system as one library**, with the other 1,725 as they were. Builds didn't get faster, because almost all of the starts were still there.
- **Entities or the core as one library each.** We left it at the idea: a new field of an order would then rebuild everything that shows a listing.
