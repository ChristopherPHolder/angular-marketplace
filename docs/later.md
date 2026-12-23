# Later

What the plan has but we don't build for now. Nothing in the app depends on these parts. A market that names one of their widgets or pages just doesn't show it.

On December 23, 2026 we stopped adding parts and finished what had begun. What nobody had started waits here since then, whole areas such as messages, marketing and earnings included.

An area, domain or entity of [`tools/map/map.json`](../tools/map/map.json) waits when it has `"later": true`, and single parts wait in `laterPages` and `laterWidgets`. With `"onServer": true` too, its rules and addresses work on the server already and only its pages wait, such as the audit log. The lists below come from there.

## What is written already

The branch `later/company-behind-the-shop` has the entities document, company, shift, supplier, storage-place, stock-item and purchase-order, each with made-up data. It was written when every part was a library. After merging, run `npm run libraries` and `npm run map`: that puts the parts into their libraries and takes the old project files away. The branches `later/partners`, `later/company-site` and `later/account-verification` need the same.

- The server has no rules for them yet, so it doesn't answer for them at all. Write those in `ENTITY_RULES` before anything shows them.
- A document says who may read it (`visibility`), but the server doesn't check that yet. Until it does, a rule for documents would show contracts to people they aren't for.
- `team/company-all` has fuller first versions, such as tasks for the warehouse and credit limits of companies.

## How to pick one up

1. Remove `"later": true` from the area or domain in [`tools/map/map.json`](../tools/map/map.json). Start with the domains under "Needs first". If only some domains of an area should come back, mark the others. Remove it from the entities the area needs too, and build those first.
2. Run `npm run map`. It checks the plan and says what is missing.
3. Say what its widgets show, in `tools/generate/areas/widgets/<area>.mjs`. [The generator](../tools/generate/README.md) explains how, and `listing.mjs` is a good example. Families, stores and texts work as in the areas that exist.
4. An area that comes back is one library, and a domain is a folder in it. [The rule](architecture.md#adding-something) is in the plan already, so there is nothing to decide.
5. Run `npm run generate -- services/` (or another area or domain), then `npm run libraries`, which creates the project files and makes the app know what is new.
6. Add German and Spanish texts in `libs/server/texts/src/lib`, in the file of the area. A test names those that are missing.
7. Place the new widgets and pages in the markets that should have them, in `libs/server/markets`, and connect what waits for the area. The connections are listed below and come back into the plan by themselves.
8. Run `npx nx affected -t lint test build` and `npx nx test-browser marketplace`.

One domain after the other works best, each with a commit of its own.

<!-- map -->

No area or domain waits at the moment.

<!-- /map -->
