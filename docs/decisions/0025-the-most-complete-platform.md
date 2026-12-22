# 25. The most complete platform we can build

Status: accepted

## Context

The app had everything around buying, selling and moderating. The model for the demo is a real application with more than 8,000 components on top of a design system, all with a job of their own. That is where the tools of a large company start to feel slow.

A first plan to get there added components by rule, such as a settings form and a loading state per widget. When we measured it, 772 of 1,929 components had the same template as another one. A demo of repeated code proves little, see [22](0022-by-what-it-does.md) and [23](0023-nothing-twice.md).

## Decision

The app grows by **things people can do**. We aim for about 8,000 components. Without the company behind the shop, the plan has about 7,100.

- **Later, the company behind the shop:** `warehouse`, `fleet`, `stores`, `purchasing`, `product-data`, `customers`, `finance`, `business`, `compliance`, `staff`, `repairs` and `saleroom`. They are planned in detail and wait in [Later](../later.md), so that everything around the shop gets finished first.
- **Content and promotion:** `content` with editors for pages, emails, forms and pictures, `marketing`, `company-site` and `live` shows.
- **Tools around it:** `developers`, `automation`, `learning`, `documents` and `venues` for events and tickets.
- **Pages are complete:** they have what somebody needs who works with them all day, such as an editor with a preview, a planner or a comparison.

The rules stay the same:

- What differs only in names, texts or fields is data for one shared component. `npm run duplicates` fails if somebody copies one.
- Each area is made of modules. A market switches on what its company does, and people see what their role allows.
- Areas are connected by widgets, actions, topics and routes, never by imports. An entity that exists is used wherever it fits: a bill from a supplier is an `invoice`.

What we left out: icons as components, copies per country, and several designs for pages only staff see.

## Consequences

- Many teams' work is in one build, as in many large companies. Visitors of the shop don't download it, because every domain is loaded on demand.
- Builds, lint and tests take clearly longer. That is the point of the demo.
- The menu for staff has to stay usable with about thirty areas.
- Special parts are written by hand. That takes longer than generating them.
- In reality, some companies would make these separate apps. One app shows best what the tools have to handle.
