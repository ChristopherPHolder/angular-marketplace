# 21. Rebuild a library only when the types it uses change

Status: replaced by [31](0031-one-build-from-source.md)

## Context

By default Nx rebuilds a library when any source file of a library below it changes. We edited the template of `design-system/icon` in a workspace of 585 projects:

- Nx rebuilt 121 projects. Apart from the icon library and the app, none of their output changed.
- Undoing the edit restored all of them from the cache, with their old file times. The dev server didn't react and kept showing the edit.

## Decision

- A library's build depends on its own files and on the `.d.ts` files of the libraries below it. It compiles against those, so nothing else can change its output.
- The app still depends on everything.
- After a rebuild, a script gives restored files the current time, so the dev server sees them.

Each needs the other. Without the first, too many files change at once and the dev server misses some of them. Without the second, it ignores restored files.

## Consequences

- The same edit rebuilds 2 projects instead of 121.
- Changing a public type still rebuilds everything that uses it.
- Nx can only decide whether a library needs a build after the ones below it are done.
- It isn't what Nx generates for Angular libraries, so numbers for the default setup have to be measured without it.

## Sources

- [Nx: configure inputs for task caching](https://nx.dev/docs/guides/tasks--caching/configure-inputs), on `dependentTasksOutputFiles`
