# 10. Pages are built from widgets

Status: accepted

## Context

Each market wants different things on the same page, and staff should be able to move them around. A page also shows things from several areas, which aren't allowed to import each other.

## Decision

- A page's layout has named slots. The backend decides which widgets go in them.
- Widgets are found by name in a registry and loaded with `import()`.
- `widget` becomes a library type. Like a feature, it may use `ui`, `data-access` and `util`.
- Widgets trigger named actions instead of calling other areas.
- Flows with rules, such as checkout, keep their steps in code.

[The core](../core.md#layout-and-widgets-what-goes-where) shows how it works.

## Consequences

- Areas can share a page and stay independent.
- Names in configuration aren't checked by the compiler, so sample markets have to be tested against the registry.
- We need to measure what this costs in requests and hydration. The first step is a spike on one page.

## Sources

- [Airbnb's server-driven UI](https://www.infoq.com/news/2021/07/airbnb-server-driven-ui)
- [Zalando's rendering engine](https://engineering.zalando.com/posts/2021/09/micro-frontends-part2.html)
- [Shopify: server-driven UI in the Shop app](https://shopify.engineering/server-driven-ui-in-shop-app)
