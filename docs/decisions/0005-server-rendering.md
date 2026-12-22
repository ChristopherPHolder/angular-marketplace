# 5. Render every page on the server

Status: accepted

## Context

Marketplace pages are public and need to be found by search engines. Listings change often, so prerendered pages would go stale.

## Decision

Use `@angular/ssr`, with every route rendered per request (`RenderMode.Server`).

## Consequences

- Code that runs while rendering can't use `window` or `document` directly.
- Pages behind sign-in are rendered on the server too, although search engines never see them. They could switch to client rendering in `app.routes.server.ts`.
- Each build produces a server as well as a browser bundle.

## Sources

- [Angular: server and hybrid rendering](https://angular.dev/guide/ssr)
