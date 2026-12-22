# 27. Widgets share what somebody chose through their page

Status: accepted.

## Context

A market places widgets of different areas on one page, and they don't know each other. That was fine until somebody picked a size. The picker said "1 left", and the buy box next to it said "4 left", because each knew only the listing. What people choose belongs to the page, not to the widget they chose it in.

What we looked for:

- Areas stay apart: `purchase` must not import `listing/variants`.
- The server draws the same as the browser. A widget that hydrates late finds what was chosen before.
- A link brings back what somebody looked at, where that makes sense.
- Nothing of one request, or of one listing, gets into another.
- A widget works when nobody else is on the page.

What we compared:

| Way                                                | Why not, or what we took from it                                                                                                                  |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Events between widgets                             | Who comes late has missed them. A widget that hydrates on scroll always comes late                                                                |
| Everything in the address, as nuqs does for React  | Right for a size, wrong for held seats or a personal engraving. We took over keys with a type and a `read` that doesn't believe everything        |
| The server draws the parts again, as Shopify does  | A round trip for every click. The theme still has to know which other sections to update                                                          |
| One store for the whole app, as Astro recommends   | Two pages can be open at once, such as a list with a preview. Astro's guide also says that what the server writes to it doesn't reach the browser |
| A store for each kind of page, written by its area | Every area would import it, and each new page type needs one                                                                                      |
| A service each page provides, with typed keys      | What we do. Angular gives every instance of a component its own copy of what it provides, and everything inside can see it                        |

## Decision

- Each `core-page-layout` provides a `PageState`. Widgets use `readFromPage()`, `shareWithPage()` and `contributeToPage()`.
- Keys have a type and live in the model of the entity they are about, so all areas can import them: `CHOSEN_VARIANT` is in `entities/listing/model`.
- It holds only what people **chose**. What a widget shows before that comes from one function in the same model, such as `chosenVariant()`. So all widgets show the same without anybody having to be first.
- A key can say how it is written in the address. The address is then the only place it is in. What is personal, or held for one person, never gets an address.
- State belongs to what the page is about. Another listing starts empty. Coming back within a visit, for example after signing in, brings it back.
- Several widgets can add to a list, such as the parts of a price. Each entry has a key, and leaves with its widget.
- Two widgets that ask for the same listing share one request. That is separate from page state, in `core/api`.

## Consequences

- A widget must read the key itself, and not through a helper, so that tools can see what it shares.
- The address changes with a short delay, and replaces the entry in the history. Going back leaves the page, and doesn't undo the size.
- Reloading keeps only what is in the address.
- The price a widget shows is only for people. The server works it out again when somebody orders.
- Changing the name of a key, or how it is written in the address, breaks links people have kept.

## Sources

- [Shopify: products with many variants](https://shopify.dev/docs/storefronts/themes/product-merchandising/variants/support-high-variant-products): option values in the address, sections drawn again by the server
- [Astro: share state between islands](https://docs.astro.build/en/recipes/sharing-state-islands/): a small store, and what it can't do on the server
- [nuqs: basic usage](https://nuqs.dev/docs/basic-usage): typed state in the address
- [Angular: hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection): one instance of a service for each component
