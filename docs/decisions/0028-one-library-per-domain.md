# 28. One library per domain

Status: accepted. Changes how [13](0013-size.md) and [26](0026-the-app-is-a-shell.md) split libraries, and makes [21](0021-rebuild-only-when-types-change.md) the default.

## Context

We had 1,819 libraries, one for each type, page, widget and design system component. The median had 160 lines. Building them one by one took 30 to 39 minutes on CI, and compiling all of them together with the app about one minute. Even after an edit, an incremental build was often slower than starting over.

Most of that isn't compiling. A library costs about 1.8 s of work when it is built alone, and as a part of a larger one a fraction of that.

## Decision

- A domain, an entity and a mechanism of the core are one library each. So are `design-system`, `toolkit`, `fields`, `layouts` and `interactions`. That makes 340.
- What used to be a library is a part of one, with an entry point of its own. Imports stay as they were, and a widget still loads on its own.
- `npm run libraries` checks what parts use of each other, because ESLint only sees libraries.
- `tsconfig.base.json` has one path per library, with a `*` for its parts. TypeScript goes through that list again and again.
- A library is only rebuilt when the types it uses change.

## Consequences

On a laptop with 16 cores, single runs:

|                           | 1,819 libraries | 340 libraries |
| ------------------------- | --------------- | ------------- |
| Build, nothing cached     | 5.5 to 6 min    | 2 min 16 s    |
| After editing the app     | 15.5 s          | 11.5 s        |
| After editing one domain  | 19 s            | 14 s          |
| After editing an entity   | 41 s            | 15 s          |
| After editing the button  | 3 min 9 s       | 21.5 s        |
| After editing the toolkit | 4 min 18 s      | 18 s          |
| Lint, nothing cached      | 3 min 49 s      | 56 s          |
| Tests, nothing cached     | 19 min          | 8 min 40 s    |

The edits only added a comment. Compiling everything together with the app takes about 23 s there, so an incremental build is now faster after an edit, and still slower when nothing is cached.

- A change to the public types of one design system component rebuilds everything that uses the design system.
- `nx affected` is less precise: a change to one widget tests its whole domain.

## Also tried

Only the design system as one library, with the other 1,725 as they were. Builds didn't get faster, because almost all of the starting costs were still there.
