# 20. Fastify instead of Express

Status: replaced by [33](0033-effect.md)

## Context

Nx sets up server rendering with a small Express server. Ours does more: it is the one [backend the app knows](../white-label.md#sources-where-the-data-comes-from), with sessions, search, live events, uploads and an address for every kind of thing.

With Express, every route checked its own input by hand, and one forgotten check was a hole. Errors in asynchronous code needed a wrapper, and tests needed a real port.

## Decision

The server is a **Fastify** app. `apps/marketplace/src/server.ts` starts it, and everything else is in `apps/marketplace/src/server`.

- **Every part is a plugin** with its own prefix: session, markets, entities, search, live events, tracking, requests, settings, uploads.
- **Hooks do what every request needs**: who is asking, which market it is about, and whether the request comes from our own pages. Who may do something is checked before the body is read.
- **JSON schemas describe what goes in and out.** They replace checks by hand, and a field we didn't plan to send can't leave.
- **Each route says how large a body may be.**
- **Angular draws whatever has no route.** It writes to Node's own response, so Fastify hands that over with `reply.hijack()`.
- The dev server and the build use the same app, through `reqHandler`.

## Consequences

- A field that is missing in an answer's schema is dropped **without an error**. Open records, such as the attributes of a listing, need `additionalProperties: true`. A test sends a whole listing through to be sure.
- Tests call `app.inject()` without a port. Only live events need a real connection.
- Live events are closed in `preClose`. `onClose` comes after the last request has ended, and these never end by themselves.
- Files get a route each. We measured 3,000 of them: that adds 40 milliseconds to the start, and a file then takes 0.1 instead of 1.6 milliseconds, because one route for all of them looks through the whole folder every time. A file added while the server runs isn't found.
- What Nx generates for a new app is still Express, so its examples don't fit here.

## Sources

- [Fastify: plugins](https://fastify.dev/docs/latest/Reference/Plugins/) and [encapsulation](https://fastify.dev/docs/latest/Reference/Encapsulation/)
- [Fastify: validation and serialization](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/)
- [Fastify: closing the server](https://fastify.dev/docs/latest/Reference/Server/#close), with the order of `preClose` and `onClose`
- [Fastify: testing](https://fastify.dev/docs/latest/Guides/Testing/)
- [Angular: server rendering with other frameworks](https://angular.dev/guide/ssr#configuring-server-side-rendering-on-nodejs)
