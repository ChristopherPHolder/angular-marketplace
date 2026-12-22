# 18. Layout and behavior are configured in separate layers

Status: proposed

## Context

Markets need to differ in more than colors: how pages are arranged, which banners and carousels they use, and what happens on a click. One big "layout" setting would tie all of that together.

## Decision

- Six independent choices: frame, page template, arrangement, widget design, theme and interactions.
- Widgets report what happened, such as "opened". `core/interactions` decides what that does in this market.
- Settings go from general to specific: preset, market, page type, category, page, section.
- Presets are complete starting points.
- Clients can't add their own code or CSS.

[Layouts and interactions](../layouts.md) shows the options.

## Consequences

- There are far more combinations than we can test. We test every option on its own, every preset as a whole, and that widgets work at the widths they declare.
- The `containers` blocks became arrangements, so there is one way to place widgets instead of two.
- The studio's layout editor becomes one of the largest parts of the app.

## Sources

Listed in [Layouts and interactions](../layouts.md#sources).
