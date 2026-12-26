# The core

The core is what makes one codebase able to be any marketplace. It has no idea what a bag, a review or a sneaker is. Areas and entities build on it; it never imports them.

It isn't one thing but a set of mechanisms:

<!-- map -->

```mermaid
flowchart TB
  market["<b>Decides what this market is</b><br/>configuration, modules, theming, localization, experiments, catalog, selling, processes"]
  page["<b>Builds the page</b><br/>navigation, layout, interactions, motion, widgets, preview, page-state, areas, actions, forms, search, media, charts, maps, reporting, activity, tables, kinds, editor, documents, seo"]
  live["<b>Keeps people informed</b><br/>notifications, realtime, offline"]
  base["<b>Everything relies on</b><br/>authentication, session, permissions, consent, tracking, errors, storage, api, sources"]
  market --> page & live --> base
```

| Mechanism        | What it does                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------- |
| `configuration`  | Loads and validates the market: what it sells, looks like and allows                        |
| `modules`        | Knows which features are switched on                                                        |
| `theming`        | Turns theme values into CSS variables                                                       |
| `localization`   | Language, currency, units and formats                                                       |
| `experiments`    | Feature flags and test variants                                                             |
| `catalog`        | Knows listing types and their attributes; draws specifications, filters and forms from them |
| `selling`        | Knows what a market lets sellers do, what a sale costs, and what buyers go through          |
| `processes`      | Runs the steps of a sale, booking or claim, in the order the market chose                   |
| `navigation`     | Menus and links that work in every market                                                   |
| `layout`         | Picks the frame, page template and arrangements, and fills their slots                      |
| `interactions`   | Decides how things respond, such as what a click on a card does                             |
| `motion`         | Animations and gestures that respect what people have switched off                          |
| `widgets`        | Finds, loads and renders a widget by name                                                   |
| `preview`        | What the studio and the market in its frame tell each other                                 |
| `page-state`     | Holds what several widgets of one page share, such as the chosen variant                    |
| `areas`          | What a part of the business tells the app about itself                                      |
| `actions`        | Runs what a widget asks for by name, such as "add to bag"                                   |
| `forms`          | Form fields and validation, drawn from a schema                                             |
| `search`         | Queries, filters and results, whichever search engine answers                               |
| `media`          | Image sizes, uploads and galleries                                                          |
| `charts`         | Charts for seller and staff pages                                                           |
| `maps`           | Maps, geocoding and distance                                                                |
| `reporting`      | Metrics, date ranges, breakdowns and exports                                                |
| `activity`       | What happened to a record, and notes about it                                               |
| `tables`         | Sorting, paging and bulk selection                                                          |
| `kinds`          | One set of views for every kind of thing, from a description of its fields                  |
| `editor`         | Writing text and content made of blocks, and showing it                                     |
| `documents`      | Printable pages, such as invoices, tickets and labels                                       |
| `seo`            | Titles, descriptions and structured data                                                    |
| `notifications`  | Takes messages from anywhere and delivers them where they belong                            |
| `realtime`       | One live connection to the backend                                                          |
| `offline`        | Keeps drafts and retries when the connection drops                                          |
| `authentication` | Signs people in and out, and confirms it's them before something sensitive                  |
| `session`        | Knows who is signed in and which company they act for                                       |
| `permissions`    | Answers whether the current person may see or do something                                  |
| `consent`        | What somebody agreed to, and what may be remembered about them                              |
| `tracking`       | Page views, widget views and clicks                                                         |
| `errors`         | Error reporting and fallback screens                                                        |
| `storage`        | Browser storage that also works on the server                                               |
| `api`            | HTTP client, protection against forged requests, retries and caching                        |
| `sources`        | On the server: which source answers for what, and whose id something has                    |

<!-- /map -->

The rest of this page explains the ones that carry the design. [Sign-in and permissions](access.md) and [sources and modules](white-label.md) have their own pages.

## Configuration: what a market is

The market is part of the address: `/sneakers/search`, `/homes/search`. The app loads its configuration on the server before rendering anything.

```mermaid
sequenceDiagram
  actor Visitor
  participant Server as App on the server
  participant Config as core/configuration
  participant API as Backend
  participant Page as core/layout
  Visitor->>Server: GET /homes
  Server->>Config: load "homes"
  Config->>API: fetch the market
  API-->>Config: theme, catalog, layouts, rules
  Config->>Config: validate, fill gaps with defaults
  Config-->>Server: market is ready
  Server->>Page: render the "landing" page
  Page-->>Visitor: HTML with the homes theme and widgets
  Note over Visitor,Page: The browser reuses the same configuration and doesn't fetch it again
```

A shortened example:

```json
{
  "market": "homes",
  "theme": {
    "color-primary": "#6b4226",
    "radius": "12px",
    "font-heading": "Fraunces"
  },
  "catalog": {
    "apartment": {
      "attributes": [
        {
          "name": "floor-area",
          "type": "number",
          "unit": "m²",
          "filter": "range",
          "onCard": true
        },
        {
          "name": "heating",
          "type": "choice",
          "options": ["gas", "heat pump"],
          "filter": "list"
        }
      ]
    }
  },
  "selling": { "modes": ["offer", "deposit"] },
  "layouts": {
    "listing-details": {
      "main": [{ "widget": "listing.gallery" }, { "widget": "listing.key-facts", "options": { "columns": 3 } }, { "widget": "product.floor-plan" }],
      "side": [{ "widget": "listing.seller-card" }, { "widget": "purchase.offer-button" }]
    }
  }
}
```

Configuration is **data, never code**. It can't contain HTML, CSS rules or scripts. A widget or action that the app doesn't know is skipped and reported, so a bad configuration can't break a page.

It also says which features are switched on and where each kind of data comes from. [White label](white-label.md) covers both.

## Layout and widgets: what goes where

A layout has named slots. Each slot holds a list of widgets. The page doesn't know which ones it will get.

```mermaid
flowchart LR
  config["Layout from the backend<br/><code>side: purchase.offer-button</code>"] --> layout["<b>core/layout</b><br/>goes through the slots"]
  layout --> host["<b>core/widgets</b><br/>widget host"]
  host -->|"looks up the name"| registry[("Registry")]
  registry -->|"import()"| widget["purchase/offers/<br/>widget-offer-button"]
  widget --> host
  host --> page["Rendered in the slot"]
  app["App at startup"] -. "adds each area's widgets" .-> registry
```

This is what keeps areas apart. The listing page shows an offer button owned by `purchase` without importing it. Only the app knows every area, and it passes their widget lists to the registry.

A widget:

- gets its options and the page's context (such as the listing's id) as inputs
- loads its own data through its domain's `data-access`
- never assumes which page, slot or neighbour it has
- asks for things to happen through actions

### Widgets that are another one with other options

Most lists and counts of records differ only in what they show. They are **presets**: a name, and options for `records/explorer/record-list` or `records/explorer/record-breakdown`.

```ts
// libs/analytics/registration/src/lib/presets.ts
export const presets: WidgetPresets = {
  'seller-plans/plan-revenue': {
    like: 'records/explorer/record-breakdown',
    options: { kind: 'plan', by: 'period', sum: 'price' },
  },
};
```

A layout uses a preset like any other widget, and its own options win over those of the preset. In the studio it has the settings of the widget behind it. Any widget can be the one behind: a notice, a checklist, steps, a chart.

A preset loads in the browser after the page, and doesn't reload when something else on the page changes its records. A widget that needs more than that keeps its own code.

The same page in two markets:

```mermaid
flowchart LR
  code["One page<br/><b>listing/details</b>"]
  code --> sneakers["<b>/sneakers/listing/42</b><br/>listing.gallery<br/>listing.variant-picker<br/>product.size-converter<br/>purchase.buy-box<br/>discovery.bought-together"]
  code --> homes["<b>/homes/listing/42</b><br/>listing.gallery<br/>listing.key-facts<br/>product.floor-plan<br/>purchase.offer-button<br/>listing.viewing-slots"]
```

### Not every page is free-form

Checkout and the listing editor are flows with rules. Their steps stay in code, and the layout only fills the slots around them.

A layout is more than a list of slots: a market also chooses its frame, page templates, arrangements and interactions. [Layouts and interactions](layouts.md) covers those.

## Page state: what widgets of a page share

Somebody picks a size in one widget, and the price, the pictures and the bag follow. None of these widgets knows the others. They share a key.

```mermaid
flowchart LR
  picker["listing/variants<br/><b>variant picker</b>"] -->|"shareWithPage<br/>CHOSEN_VARIANT"| state[("<b>PageState</b><br/>one for each page")]
  state <-->|"?v.Size=42"| address["Address"]
  state -->|readFromPage| gallery["listing/details<br/><b>gallery</b>"]
  state -->|readFromPage| box["purchase/bag<br/><b>buy box</b>"]
  state -->|readFromPage| together["discovery/recommendations<br/><b>bought together</b>"]
```

```ts
private readonly chosen = readFromPage(CHOSEN_VARIANT);
protected readonly version = computed(() => chosenVariant(this.listing.value(), this.chosen()));
```

| Call                                     | For                                                                   |
| ---------------------------------------- | --------------------------------------------------------------------- |
| `readFromPage(KEY)`                      | What somebody chose elsewhere on the page. `undefined` until they do  |
| `shareWithPage(KEY)`                     | The same, to set it too. The last one to set it wins                  |
| `contributeToPage(LIST, 'key', () => …)` | One entry of a list, such as what an engraving adds to the price      |
| `stillOpen('size', () => …)`             | What people still have to do. The buy button says so, and leads there |

- Keys live in the model of the entity they are about: `CHOSEN_VARIANT`, `CHOSEN_QUANTITY` and others are in `entities/listing/model`.
- The page holds only what people chose. What everybody shows before that comes from one function next to the key, such as `chosenVariant()`.
- A widget works without the others. A market may place it alone.
- A new key gets an `address` when a link should bring it back. Never for something personal.

In a test: `TestBed.inject(PageState).set(CHOSEN_QUANTITY, 2)`. Why it is built this way: [decision 27](decisions/0027-widgets-share-through-the-page.md).

## Actions: how widgets ask for things

```mermaid
sequenceDiagram
  participant Card as Listing card
  participant Actions as core/actions
  participant Saved as discovery/saved
  participant Notify as core/notifications
  Card->>Actions: run "saved.toggle" for listing 42
  Actions->>Saved: load the handler and call it
  Saved->>Saved: save it
  Saved->>Notify: push "saved.added"
```

An area registers the actions it can handle. Anyone can run one by name, including a button in the configuration. This also avoids loading a separate widget for every heart on every card.

## Catalog: what is being sold

A listing type is a list of attributes. Each one says how it behaves, and the rest is drawn from that.

```mermaid
flowchart LR
  type["Listing type <b>apartment</b><br/>size, rooms, heating"] --> card["Listing card"]
  type --> spec["Specifications"]
  type --> filters["Search filters"]
  type --> compare["Compare table"]
  type --> form["Sell form"]
  type --> validation["Validation"]
```

Adding "balcony" to apartments is a configuration change, and it appears in all six places.

## Notifications: one place to push, many places to show

Anything can push a notification: a feature in the browser or the backend over the live connection. Rules in the configuration decide where it appears. Areas subscribe to the topics they care about.

```mermaid
flowchart LR
  subgraph from["Who pushes"]
    f1["A feature<br/><code>bag.item-added</code>"]
    f2["The backend<br/><code>offer.accepted</code>"]
    f3["Staff, from the studio<br/><code>market.announcement</code>"]
  end
  f2 & f3 --> realtime["core/realtime"]
  f1 --> notifier
  realtime --> notifier["<b>core/notifications</b><br/>remove duplicates, check the user's<br/>preferences, apply the rules"]
  f2 --> kept["Kept for the person"] --> bell["Notification bell"] & inbox["Inbox page"]
  notifier --> toast["Toast"] & banner["Banner"]
  notifier --> subs["Areas that subscribed<br/>purchase refreshes the offer"]
```

A notification has a topic, a text key, values for the text, and an optional action:

```ts
notifications.push({
  topic: 'offer.accepted',
  text: 'notifications.offer-accepted',
  values: { listing: 'Comet' },
  action: { name: 'checkout.start', params: { offer: '7' } },
});
```

Email and mobile push are sent by the backend, using the same topics and preferences.

What the backend tells somebody is also kept in their inbox (`keepFor` in `libs/server/live`), so whoever wasn't there finds it later. Two things stay out: messages, which are counted where people read them, and topics that the market shows as `nothing`. With a `link` it leads to the page it is about, and whoever opens that page has seen it.

## What could go wrong

| Risk                                                             | How we handle it                                                                                    |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Lint can't see a widget that is only named in configuration      | Test every sample market against the registry                                                       |
| Each widget loads its own data, so a page can make many requests | Widgets that ask for the same thing share one request (`SharedLoads` in `core/api`)                 |
| Loading configuration delays every page                          | Cache it on the server                                                                              |
| Hydrating dozens of dynamic widgets is slow                      | Try it on one page first, before building more                                                      |
| Configuration grows into a programming language                  | No free-form conditions or expressions in it; a real difference becomes a widget, source or process |

## Where this comes from

- [Airbnb](https://www.infoq.com/news/2021/07/airbnb-server-driven-ui): sections, screens and actions sent by the backend
- [Zalando](https://engineering.zalando.com/posts/2021/09/micro-frontends-part2.html): self-contained renderers that work on any page, chosen by rules
- [Shopify](https://shopify.engineering/server-driven-ui-in-shop-app): the backend picks the store's sections and layout
- [Sharetribe](https://www.sharetribe.com/docs/template/configuration/hosted-and-local-configurations/): a marketplace template with hosted listing types, fields and branding, validated and merged with defaults
- [Angular: rendering components programmatically](https://angular.dev/guide/components/programmatic-rendering): `NgComponentOutlet`, which the widget host would use
