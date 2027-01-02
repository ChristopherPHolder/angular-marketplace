# Building a library

How the code is written, for people and for agents. [Architecture](architecture.md) says which library may use which, and [the map](map.md) lists them all.

## A new domain

Say what is special about it, and use what is shared for the rest. Most domains are a store and a list of pages.

**1. The kind of thing**, if there is none yet, in `libs/entities/<name>/model`. Its fields, statuses and what stands out are one description, which every shared view, page, store and source reads:

```ts
export const RENTAL_KIND = describeKind<Rental>({
  name: 'rental',
  plural: 'rentals',
  label: 'Rental',
  labelMany: 'Rentals',
  title: '{assetName}: {userName}',
  statuses: RENTAL_STATUSES,
  look: { amount: 'price', facts: ['price', 'from', 'until'] },
  fields: [{ name: 'price', label: 'Price', kind: 'money' }, …],
});
```

`data-access` has a repository and a loader that take it, and `ui` the views: `RENTAL_VIEWS: KindViews<Rental> = { kind: RENTAL_KIND }`, with a component of its own only where a rental looks like nothing else.

**2. The store**, in `<area>/<domain>/data-access`. `KindStore` lists, finds, adds, changes and moves. Add what only this domain does.

```ts
@Service()
export class VehiclesStore extends KindStore<Vehicle, VehicleDraft> {
  protected readonly domain = 'fleet/vehicles';
  protected readonly loader = inject(VehicleLoader);
  protected readonly repository = inject(VehicleRepository);
  protected override readonly moves = ['workshop', 'ready', 'retired'] as const;
}
```

A domain without a kind of thing extends `DomainStore`.

**3. The pages**, in `<area>/<domain>/feature-shell`. `pagesOf()` makes the routes, with the guards, titles and layouts that belong to them:

```ts
export const routes = pagesOf(
  { domain: 'fleet/vehicles', access: 'permission', store: VehiclesStore, views: VEHICLE_VIEWS },
  [
    { page: 'list', name: 'vehicles', title: 'Vehicles', intro: 'Everything with wheels.' },
    { page: 'detail', name: 'vehicle', title: 'Vehicle' },
    { page: 'own', name: 'inspection', title: 'Inspection', load: async () => … },
  ],
);
```

There are `list`, `detail`, `overview`, `ask`, `settings`, `create`, `change`, `own-list` and `report`. A page that is like none of them is an `own` one, in a `feature-<page>` part.

**4. Its widgets.** A [preset](core.md#widgets-that-are-another-one-with-other-options) if a shared one can show it, otherwise a `widget-<name>` part.

**5. Tell the others.** Name the domain, its pages and widgets in [`tools/map/map.json`](../tools/map/map.json), and what each page is in `pages.json`. Then:

```sh
npm run map                                   # check the plan and refresh the lists in docs/
npm run libraries                             # refresh project files, TypeScript paths and registrations
npm run libraries -- fleet/vehicles/util      # also start an empty part
npm run libraries -- --check                  # change nothing, fail if something is out of step
```

Neither touches your code. The only code they write is `<area>/registration`, which makes the app know what an area has, apart from its `presets.ts`.

**6. German and Spanish texts** go in `libs/server/texts/src/lib`, in the file of the area. A test names those that are missing.

### Names others rely on

| Where                                | What                                                                                                             |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Address of a domain                  | `/:market/<area>/<domain>`. Its first page is there, the others are below it: `/<page>` or `/<page>/:id`         |
| Pages and widgets in a configuration | Their full path, such as `listing/details/gallery`                                                               |
| Context of a page about one thing    | `{ listingId: 'demo:12' }`. An id is `<source>:<id>`                                                             |
| Permissions                          | `<area>.<domain>.view` opens the pages, `<area>.<domain>.manage` changes things                                  |
| Actions                              | `bag.add` is handled by `bagAdd` of the domain that registers it                                                 |
| Requests                             | `/api/markets/:market/<things>`: `GET` with filters or `?ids=a,b`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` |
| Forms about no kind of thing         | `POST /api/markets/:market/requests` with `{ kind, about?, answers }`                                            |
| Settings                             | `GET` and `PUT /api/markets/:market/settings/<area>/<domain>/<page>`                                             |
| Views of an entity                   | `<entity-rental-label [rental]="rental" />`. A card, row or tile takes `link`, a path within the market          |

## Rules for the code

- Follow the [Angular style guide](https://angular.dev/style-guide): signals, `input()` and `output()`, `inject()`, native control flow, `@Service()`, no `Component` or `Service` suffix, `protected` for what only the template uses, `readonly` wherever possible.
- One file per class, in `src/lib/<name>/<name>.ts` with its `.html`, `.scss` and `.spec.ts`. A template of a few lines can stay inline. Export the public parts from `src/index.ts`.
- Selectors start with the library's prefix: `ds-button`, `core-widget-host`, `listing-gallery`.
- Between 50 and 600 lines per part, tests included. No filler: every line does something a real app needs.
- Never import another library through a relative path.
- Made-up names and data only. Nothing from a real person, client or listing. The one exception is `markets/mexico-marino`, a copy of a site whose owner is a friend of this project. Its texts, photos and logos belong to that site and its sellers, not to this repository.

## Colors, sizes and movement

Components use these CSS variables and never a fixed color. A market sets them in its theme.

| Variables                                                                                                                                                                                                         | For                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--color-primary`, `--color-on-primary`, `--color-background`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-success`, `--color-warning`, `--color-danger`, `--color-focus` | Colors                                                                                                                                                                                                                                                                                                                                                    |
| `--color-button`, `--color-on-button`, `--color-strong`, `--color-on-strong`, `--color-tint`, `--color-heading`                                                                                                   | For markets with more than one color of their own: buttons, dark areas, tinted areas, headings. Always with a fallback: `var(--color-button, var(--color-primary))`, `var(--color-strong, var(--color-text))`, `var(--color-tint, var(--color-surface))`                                                                                                  |
| `--radius`, `--radius-button`, `--radius-card`, `--shadow`                                                                                                                                                        | Corners and depth. The two for buttons and cards fall back to `--radius`                                                                                                                                                                                                                                                                                  |
| `--space`                                                                                                                                                                                                         | The unit of distance, 4px by default: `calc(var(--space) * 3)`                                                                                                                                                                                                                                                                                            |
| `--font-body`, `--font-heading`, `--heading-tracking`                                                                                                                                                             | Fonts                                                                                                                                                                                                                                                                                                                                                     |
| `--motion`                                                                                                                                                                                                        | How long a movement takes. `0s` for people who asked for less of it                                                                                                                                                                                                                                                                                       |
| `--frame-top`, `--frame-bottom`, `--frame-height`, `--frame-safe-bottom`, `--frame-over`, `--frame-edge`                                                                                                          | Set by the frame for the page in it: the height of its bars at the top and the bottom, the height left between them, the safe area the page has to respect itself, how much of the page lies under a see-through header, and how far its own content stays from the sides. Always with a fallback: `var(--frame-top, 0px)`, `var(--frame-height, 100dvh)` |
| `--hero-height`                                                                                                                                                                                                   | How tall the page wants what it opens with, on large screens: `min-block-size: max(var(--hero-height, 0px), 26rem)`. A hero that ignores it is as tall as its content                                                                                                                                                                                     |
| `--bar-row`, `--bar-only`, `--bar-rest`                                                                                                                                                                           | Set by a page template around what it keeps in a bar at the bottom of the window: how the things in it stand, how to show what only the bar says, and `none` for what it has no room for. `display: var(--bar-row, grid)`, `var(--bar-only, none)`, `var(--bar-rest, block)`                                                                              |
| `--ease-out`                                                                                                                                                                                                      | How movements slow down                                                                                                                                                                                                                                                                                                                                   |
| `--text-section`                                                                                                                                                                                                  | The size of a heading above a part of a page                                                                                                                                                                                                                                                                                                              |

## Phone and desktop

**One component and one HTML for every screen. CSS does the switching.** The server never guesses the device, so what it sends is right for everyone, can be cached for everyone and needs no correction in the browser.

- Phone and desktop still get designs of their own: a menu is a bar at the bottom on a phone and a column beside the page on a desktop, a filter panel is a sheet or a sidebar. It is the same element, placed and styled differently.
- Frames and page templates follow the window: `@media (width < 48rem)`. Everything smaller follows the space it gets: `@container (width < 40rem)`.
- Every slot and every widget is in the page **once**. Never draw something twice and hide one.
- Never choose markup in TypeScript by screen size: no `isMobile`, no `matchMedia` around an `@if`, no reading of the user agent. Resizing or turning a phone may not rebuild anything.
- When only the _behavior_ differs, such as whether a panel is modal, ask `matchMedia` at the moment it happens, in the event handler.
- Hover effects go in `@media (hover: hover)`, larger touch targets (44px) in `@media (pointer: coarse)`. It works from 320px wide.

## Agents first

Whatever somebody can do in the app, their agent can do too. That is why an endpoint says what it does, and the server doesn't start when one doesn't:

- Register an API with `routesOf(api)`, and annotate each endpoint with `Does`: one sentence that tells an agent what happens and what it needs. It finds an endpoint by these words.
- `NotForAgents` and a reason are for what only a person may do, such as a password, and for what only the app needs.
- Say in the schema what a value means, with `annotate({ description })`. It is all an agent sees of a form.
- What an agent in the browser can do on one page only is offered with `offerToAgents()`.

[Decision 37](decisions/0037-agents-do-everything.md) has the reasons.

## Directives and functions

- **Something that happens on an element is a directive**: listening, animating, observing, setting classes or attributes. Not a function that is handed an element. Combine them with `hostDirectives`.
- **Something shown differently is a pipe.** Something with state or that reaches outside is a service.
- **Reading an input is a `transform`:** `options = input(DEFAULTS, { transform: readOptions })`, so nobody has to remember to call it.
- A plain function takes data and returns data. Export it only when another library needs it.

## Text

Write English in the template and put it through the `text` pipe from `core/localization/ui`: `{{ 'Add to bag' | text }}`. The English text is the key a market replaces it by. Prices go through `money`, dates through `date`.

`design-system` doesn't know about markets. It takes every text as an input or as content, with no default.

## Loading data

- Always through a repository in `data-access`, which uses `ApiClient`.
- With `resource()`, and with an `id` that says exactly what it holds, such as `` `listing:${id}` ``. The server sends the loaded value along, so the browser starts with it instead of loading again.
- Show all of: loading (a skeleton of the same size), empty, failed (with a way to try again) and loaded.

## Widgets

A widget gets what it was placed with from `injectWidget()`, at construction:

```ts
export class GalleryWidget {
  private readonly widget = injectWidget<GalleryOptions>();
  protected readonly design = this.widget.design ?? 'thumbnails-below';
}
```

What many widgets do is there already:

| Use                                                                 | For                                                                                          |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `core-widget-frame` (`core/widgets/ui`)                             | Its heading, and what shows while it loads, when there is nothing, and when that didn't work |
| `core-widget-form` (`core/widgets/ui`)                              | A few questions, sent, with a thank you                                                      |
| `core-calculator` (`core/forms/ui`)                                 | Numbers somebody fills in, and what comes of them                                            |
| `core-number-chart` (`core/reporting/ui`)                           | One number day by day                                                                        |
| [A preset](core.md#widgets-that-are-another-one-with-other-options) | A list, a count or anything else another widget shows with other options                     |

It never assumes which page, slot or neighbor it has. It asks for things to happen with `Actions`, and says things happened with `Notifications`.

## How core libraries fit together

`ui` may not import `data-access`. When it needs a service that does real work, `util` holds an abstract class with that name (`WidgetRegistry`, `Actions`, `ApiClient`), `data-access` extends it, and a `provideX()` function connects the two. State without outside effects (`MarketStore`, `Session`, `Notifications`) lives in `util` directly.

## Tests

Follow the [`angular-testing` skill](../.claude/skills/angular-testing/SKILL.md): it is this repo's testing guide.

- Test what could really break: rules, calculations, steps, forms, permissions, what somebody can do on a page. Nothing asks for a test in every folder, so a part that only puts others together has none.
- [Nothing is tested twice.](decisions/0029-every-test-once.md) What a shared part does is tested where it is written: loading, trying again and empty states in `core/widgets/ui`, pages, stores and repositories in `core/kinds`, sources in `core/sources` and `sources/demo/connection`. The app tests at once who may see a domain, and that every layout shows all of its slots.
- No tests of test helpers, of made-up data, or that only look whether some text appears.
- Test what a person or caller can see: a component through the DOM, a service through its public methods.
- Use the real thing by default. Fake only what leaves the browser, with the fakes in the `testing` libraries.
- We run in jsdom, which has no layout, `matchMedia`, `IntersectionObserver` or `showModal()`. Check that such an API exists before calling it, so the component also survives the server and old browsers.
- A `testing` library is only imported by specs.

## No copies

If two components only differ in names, texts or fields, they are one component that takes the difference as data. A settings form is a schema for the shared form, a loading state is one of the shared shapes, and a report is a description for the shared report page.

A page that lists, shows or asks for a kind of thing is a [description](#a-new-domain). A widget that only lists or counts records is a [preset](core.md#widgets-that-are-another-one-with-other-options). Neither needs code of its own.

`npm run duplicates` finds components with the same template and the same code, and fails if there are any. `npm run duplicates -- orders/` looks at one area. With `--similar`, it also lists those that only share the template: each of them needs a reason.

## Checking your work

```sh
npx nx run-many -t lint test build -p design-system,purchase
npx nx test design-system --include=button   # only one part
npx prettier --write libs/design-system/button
```

## Several people or agents at once

- Stay in the folders you own. Don't edit `tools/`, the root files or another library to make yours work: say what is missing instead.
- **Commit continuously, one topic per commit**, as soon as it passes its checks: one component family, one layout, one server plugin, one domain. If the message needs an "and", it is probably two commits.
- Commit only your own folders: `git add libs/x && git commit -m "feat: …" -- libs/x`. If git says the index is locked, wait a second and try again.
- Run `npm run libraries` before committing, so `project.json` and the registrations match the code.
- Never use `git stash`, `git reset`, `git checkout <file>` or `git add -A`: they touch other people's work.
