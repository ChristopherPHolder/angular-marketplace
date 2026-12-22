# 15. Every kind of data has a contract, and sources plug into it

Status: proposed

## Context

The plan assumed one backend. A white-label client brings their own shop system, payment provider or dealer files, and may use several at once: new boats from one place, used boats from another.

## Decision

- Each entity and some core mechanisms have a **contract** library, in the app's own terms.
- A **source** library fulfils one contract for one outside system.
- Sources run on our server. The browser only knows our API.
- The market's configuration says which source answers, by a few fixed fields such as category or country.
- Search uses one index filled from every source.
- The first source is `demo`. It provides everything, so the app runs without any account.

[White label](../white-label.md#sources-where-the-data-comes-from) shows how it works.

## Consequences

- Our server becomes a real part of the system, with its own caching, timeouts and secrets.
- A contract can only promise what most systems can do. Sources say what they don't support.
- Lint has to keep sources and their secrets out of the browser bundle.

## Sources

Listed in [White label](../white-label.md#sources-for-this-page).
