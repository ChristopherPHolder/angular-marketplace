# 25. The company behind the shop is part of the app

Status: accepted

## Context

The app had everything around buying, selling and moderating: about 3,800 components. We want about 8,000, because that is where the tools of a large company start to feel slow. Decisions [22](0022-by-what-it-does.md) and [23](0023-nothing-twice.md) rule out the easy ways to get there, such as more designs per widget or a library per kind of product.

What a real company has and we didn't is everything behind the shop. Goods arrive, get stored, packed and driven around. Somebody works at the counter, pays suppliers and closes the month.

## Decision

Twelve areas are added, each with about ten domains:

| Area                                          | What people do there                   |
| --------------------------------------------- | -------------------------------------- |
| `warehouse`, `fleet`, `stores`                | Store, deliver and sell at the counter |
| `purchasing`, `product-data`                  | Buy goods and describe them            |
| `customers`, `finance`, `compliance`, `staff` | Run the company                        |
| `business`                                    | Buy for a company, with budgets        |
| `repairs`, `saleroom`                         | Fix and resell, and auction in a room  |

- Each is a module. A market switches on what its company does, and people see what their role allows.
- They need 31 new entities, such as a supplier, a till and a lot. An existing entity is used wherever it fits: a bill from a supplier is an `invoice`.
- They follow the rules of every other area: connected by widgets, actions, topics and routes, never by imports.
- Together with deeper pages, this leads to about 8,000 components. A part that does nothing doesn't count as progress. If we land lower, the way up is another real area.

What we left out: icons as components, copies per country, and several designs for pages only staff see.

## Consequences

- The app shows what large companies often have: many teams' work in one build. Visitors of the shop don't download it, because every domain is loaded on demand.
- Builds, lint and tests take clearly longer. That is the point of the demo.
- The menu for staff has to stay usable with more than twenty areas.
- In reality, some companies would make these separate apps. One app shows best what the tools have to handle.
