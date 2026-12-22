# 14. The backend decides access, the core asks

Status: proposed

## Context

Visitors, buyers, seller teams and staff share one app, and pages are assembled from widgets that configuration can put anywhere. If each area does its own access checks, some will be forgotten.

## Decision

- The backend decides on every request. Checks in the app are only for convenience.
- Three core mechanisms: `authentication` signs people in, `session` knows who they are, `permissions` answers whether they may do something. Only `account` may import `authentication`.
- The app asks about permissions, never roles. Permissions about one order or listing arrive with it.
- The browser gets a session cookie and never a token.
- Every domain in the map says who can open it. Unknown means no.

[Sign-in and permissions](../access.md) shows how it works.

## Consequences

- Our server becomes responsible for sessions, not just for rendering.
- Pages for signed-in people can't come from a shared cache.
- The backend has to send permissions along with the things it returns.

## Sources

Listed in [Sign-in and permissions](../access.md#sources).
