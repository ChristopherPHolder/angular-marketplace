# Later

What the plan has but we don't build for now. Nothing in the app depends on these parts. A market that names one of their widgets or pages just doesn't show it.

An area or domain of [`tools/map/map.json`](../tools/map/map.json) waits when it has `"later": true`, and single parts wait in `laterPages` and `laterWidgets`. The lists below come from there.

## How to pick one up

1. Remove `"later": true` from the area or domain in [`tools/map/map.json`](../tools/map/map.json). Start with the domains under "Needs first". If only some domains of an area should come back, mark the others.
2. Run `npm run map`. It checks the plan and says what is missing.
3. Say what its widgets show, in `tools/generate/areas/widgets/<area>.mjs`. [The generator](../tools/generate/README.md) explains how, and `listing.mjs` is a good example. Families, stores and texts work as in the areas that exist.
4. Run `npm run generate -- services/` (or another area or domain), then `npm run libraries`, which makes the app know the new libraries.
5. Add German and Spanish texts in `apps/marketplace/src/server/texts`, in the file of the area. A test names those that are missing.
6. Place the new widgets and pages in the markets that should have them, in `apps/marketplace/src/server/markets`, and connect what waits for the area. The connections are listed below and come back into the plan by themselves.
7. Run `npx nx affected -t lint test build` and `npx nx test-browser marketplace`.

One domain after the other works best, each with a commit of its own.

<!-- map -->

No area or domain waits at the moment.

## Parts of domains that exist

- `studio/notification-rules`: the page "rule editor"
- `studio/presets`: the page "preset editor"

<!-- /map -->
