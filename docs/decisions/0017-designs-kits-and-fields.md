# 17. Grow through designs, kits and fields

Status: accepted, except for kits, which [22](0022-by-what-it-does.md) replaces. The number of components is no goal any more.

## Context

The demo should have around 10,000 components, because templates are what the Angular compiler works on. The plan had about 3,000. It also still leaned on two kinds of product, although the app should sell anything.

## Decision

Three things add components that a real product would have too:

- **Designs:** a widget can have several, such as seven kinds of listing carousel. The layout picks one.
- **Kits:** the widgets and pages that one kind of product needs, such as a seat map for tickets.
- **Fields:** a component for every type of product detail in every place it appears.

There is also a new `blocks` area with banners, ads, carousels and other sections for any page.

[Components](../components.md) lists them and shows how they are counted.

## Consequences

- Kits are named after products, which [decision 9](0009-markets-are-configuration.md) ruled out for areas. The difference is that a kit only adds to the app. Nothing else may depend on it, and any market can use any kit.
- Each design and kit widget loads separately, so visitors download only what their page shows. The app will have thousands of lazy chunks, which is itself worth measuring.
- Most of these have to be generated. Handwritten examples of each kind come first.
- We don't add components just to raise the number. Icons aren't counted.
