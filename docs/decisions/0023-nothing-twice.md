# 23. Nothing twice

Status: accepted. Replaces [17](0017-designs-kits-and-fields.md) together with [22](0022-by-what-it-does.md).

## Context

Decision 17 grew the app towards 10,000 components with rules instead of reasons:

- Every widget had five designs, also those only staff see, such as the list of open support cases.
- Many of the 131 blocks repeated a widget of another area, for example the countdown of a sale.
- There were 52 types of field. Weight, volume and distance are all a measurement with a unit.
- Every entity had nine views. No page showed the hover card or the picker of any of them.

It made the app larger without making it more like a real one, and a measurement of repeated code says little.

## Decision

- A widget has **one design**. It gets more only where a market would really choose between them, and only on pages visitors see. "Compact" isn't a design: a widget adapts to the room it has.
- What several widgets draw, such as a dial or a timeline, is **one shared component**.
- A thing exists **in one area**. Any page may show it from there.
- There is a type of field for each **kind of value**. Units, limits and formats are settings.
- An entity has the **views that a page shows**. The next one comes with the page that needs it.
- More components come from more things people can do, never from repeating what exists. See [25](0025-the-company-behind-the-shop.md) for the size we want.

## Consequences

- Fewer components, so builds and tests take less time than planned before. What is left is closer to what a company would really write.
- Shared components are used by more libraries, so changing one of them rebuilds more.
- A market that wants another look for a widget with one design needs a release, or a theme.
