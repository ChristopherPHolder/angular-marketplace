# 33. The server is written with Effect

Status: accepted. Replaces [20](0020-fastify.md).

## Context

The server asks up to sixteen systems for one page. Any of them can be slow, down or wrong, and most of our server code is about that: time limits, retries, what we knew last, who has to clean up, and in which order things stop.

With Fastify and promises, none of it was visible. A function that returned `Promise<Order>` didn't say that it could fail with "sold already", that it needed the session, or that somebody had to stop its timer. Errors were thrown as `HttpError` and found again by their status. What a part needed came in as options, handed from `api.ts` through every plugin. Tests that waited for something waited for real, or replaced the clock of the whole process.

## Decision

Everything that runs only on the server is an [Effect](https://effect.website) program: `libs/server`, `libs/sources` and `apps/marketplace/src/server`. The browser has none of it. What both use, such as the contracts, imports its types only.

- **What can go wrong is in the type.** Every way to say no is an error of its own, such as `NotFound` or `Conflict`, in `core/sources/util` and `server/http`. Each has one status, in one place. What is our own fault is a defect: it is logged, and people read that something went wrong.
- **What a part needs is a service**: `Markets`, `Sessions`, `KeptData`, `EntityChanges`. A part is a `Layer` that names what it needs, and `api.ts` puts them together. Forgetting one doesn't compile.
- **Endpoints are described with `HttpApi`**: address, what goes in and out, and how it may fail. Only what is in the schema leaves the server.
- **Who is asking and about which market** are middleware that provide `CurrentVisitor` and `CurrentMarket`. Who may do something is an annotation of the endpoint, checked before the body is read.
- **Whatever goes on by itself lives in a scope**: clocks, listeners, connections. It ends when its layer does, so nobody has to remember a hook.
- **A write goes on to its end.** Effect stops a request when the browser goes away, which is right for reading. `makeEntityWriter` stores something, writes the history and tells people without an interruption in between.
- **Things wanted at the same time are asked for together.** `makeLookup` is a `RequestResolver`: a list of forty listings asks once for its sellers.
- **Settings come from `Config`**, and a wrong one stops the server at the start.
- **Angular draws whatever has no route.** It answers with a web `Response`, so our headers and errors are the same for pages and data.

What stays plain: functions that only compute, such as prices and access rules, and `Storage`, because SQLite in Node answers at once.

## Consequences

- Effect has a way of its own to write things, and it takes time to learn. `AGENTS.md` sends agents to its guide in `node_modules` before they write any of it.
- `npm run effect` checks its own rules, such as an effect that never runs or `new Date()` instead of the clock. CI runs it, and editors show the same with `@effect/language-service`.
- Version 4 is young, and its HTTP parts are marked as unstable. A minor version can change them, so read the changes before an update.
- A JSON body isn't bent into shape any more: `"5"` where a number belongs is refused.
- An address that can't exist, such as `/versions/abc`, is a 404 now, not a 400.
- Tests ask the server through `fetch`, without a port. Time in them is a `TestClock` that moves when they say so.
- A field that is missing in the schema of an answer is dropped **without an error**, as before. `maybe()` is for one that can be missing.

## Sources

- The guide that comes with the package: `node_modules/effect/AGENTS.md`
- [Effect: documentation](https://effect.website/docs)
- [Angular: server rendering with other frameworks](https://angular.dev/guide/ssr#configuring-server-side-rendering-on-nodejs)
