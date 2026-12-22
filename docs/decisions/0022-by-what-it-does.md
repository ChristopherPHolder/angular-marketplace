# 22. Name product widgets by what they do

Status: accepted. Replaces the kits of [17](0017-designs-kits-and-fields.md).

## Context

Decision 17 added a folder for each of 83 kinds of product, such as cars, wine and shoes: 919 libraries, almost a third of the plan. That broke [decision 9](0009-markets-are-configuration.md), which says that no area is named after what it sells.

- Selling a new kind of product meant writing a new library.
- The 455 widgets in them followed about 35 patterns. The mileage of a car, the engine hours of a boat, the battery health of a phone and the grade of a coin were four libraries with the same scale.
- They were there to reach 10,000 components, not because the app needed them.

## Decision

- One area, `product`, replaces the kits. Its domains are what a widget does: scales, records, compatibility, sizes, calculators, bookings and so on.
- No library, widget, option or type in it names a product.
- A **kind of product** is configuration from the backend: its fields, and which widgets show them with which options and texts. The widgets come with the category of a listing, so one market can sell many kinds.
- A widget needs code of its own when it behaves differently. Another title, unit, icon or scale is an option.
- Sellers fill in fields, and `core/forms` asks for them, tables included. There is no form per widget.
- The texts and examples written for the 83 kinds become demo configuration on the server.

## Consequences

- A new kind of product needs no release. The studio can make one.
- The plan is smaller, both in libraries and components. The number of components is what comes out, not a goal.
- Widgets have more options, which have to be validated, documented and covered by tests with very different products.
- A widget can't know what is typical for a product, such as how far a car drives in a year. The configuration says so.
