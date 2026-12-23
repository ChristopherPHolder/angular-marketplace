# Layouts and interactions

The lists on this page come from [`tools/map/map.json`](../tools/map/map.json).

A market can change how it is arranged and how it behaves, not only its colors. There are six separate choices, from the outside in:

```mermaid
flowchart LR
  frame["<b>Frame</b><br/>side menu"] --> template["<b>Page template</b><br/>sticky summary"] --> arrangement["<b>Arrangement</b><br/>swiper"] --> widget["<b>Widget and design</b><br/>listing carousel,<br/>coverflow"]
  theme["<b>Theme</b><br/>colors, type, spacing"] -.-> frame & template & arrangement & widget
  interactions["<b>Interactions</b><br/>card opens a side panel"] -.-> widget
```

They are independent. Any arrangement can hold any widget that fits, and a change in one doesn't undo the others.

## Layouts

<!-- layouts -->

| Kind        | What it is                                   | Options                                                                                                                                                                         |
| ----------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frame       | What stays around every page                 | header and footer, side menu, bottom tabs, split screen, dashboard, distraction-free, immersive, magazine, embedded, kiosk                                                      |
| Landing     | Page template for landing and campaign pages | shop window, magazine, search first, single product, endless feed, link hub, story                                                                                              |
| Results     | Page template for search and categories      | filters beside, filters on top, split map, full-screen feed, table                                                                                                              |
| Details     | Page template for one listing                | two columns, gallery first, sticky summary, long story, tabs, split screen, compact                                                                                             |
| Checkout    | Page template for paying                     | one page, steps, accordion, side sheet, conversation                                                                                                                            |
| Workspace   | Page template for sellers and staff          | list and detail, dashboard grid, board, table, form with preview                                                                                                                |
| Personal    | Page template for account and orders         | side menu, tiles, tabs, timeline                                                                                                                                                |
| Arrangement | How a section places its widgets             | stack, columns, sidebar, even grid, masonry, bento, free grid, swiper, tabs, accordion, steps, overlap, sticky pair, scroll scenes, resizable panes, drawer, pop-up, sticky bar |

<!-- /layouts -->

A page is a **template** with slots. A slot holds **sections**. Each section picks an **arrangement** for its widgets:

```mermaid
flowchart TB
  subgraph template["Template: sticky summary"]
    direction LR
    subgraph main["Slot: main"]
      direction TB
      s1["Section, <b>stack</b><br/>gallery, key facts"] ~~~ s2["Section, <b>tabs</b><br/>description, specifications, reviews"] ~~~ s3["Section, <b>swiper</b><br/>similar listings, sponsored listings"]
    end
    subgraph side["Slot: side, stays in view"]
      s4["Section, <b>stack</b><br/>price, buy box, seller card"]
    end
  end
```

```json
{
  "page": "listing-details",
  "template": "sticky-summary",
  "slots": {
    "main": [
      { "arrange": "stack", "widgets": ["listing.gallery", "listing.key-facts"] },
      {
        "arrange": "swiper",
        "options": { "perView": { "phone": 1.2, "desktop": 4 }, "gap": "medium" },
        "widgets": ["discovery.similar-listings"]
      }
    ],
    "side": [{ "arrange": "stack", "widgets": ["purchase.buy-box"] }]
  },
  "interactions": { "opening-a-listing": "side-panel" }
}
```

### Sections inside of sections

A section can hold other sections after its widgets, up to four deep. For the arrangement around it, a section is one thing more: a tab, a column, a slide.

```mermaid
flowchart TB
  subgraph tabs["Section, <b>tabs</b>"]
    direction LR
    d["Description"] ~~~ r["Reviews"]
    subgraph columns["Section, <b>columns</b>, label: Where it is"]
      direction LR
      m["Map"] ~~~ h["Opening hours"]
    end
    r ~~~ columns
  end
```

```json
{
  "arrange": "tabs",
  "widgets": [{ "widget": "listing/details/description" }],
  "sections": [
    {
      "arrange": "columns",
      "label": "Where it is",
      "widgets": [{ "widget": "listing/location/map" }]
    }
  ]
}
```

To put a widget after a section, give it a section of its own. Widgets themselves have no slots: what holds other things is an arrangement.

### Who sees it, and when

`when` on a widget or a section says for whom it is. All of it has to be true:

| Condition          | Example                       | It is there                                                    |
| ------------------ | ----------------------------- | -------------------------------------------------------------- |
| `signedIn`         | `false`                       | only for visitors, such as a welcome                           |
| `company`          | `true`                        | for people who act for a company                               |
| `permission`       | `"listing.publish"`           | for people who may do this                                     |
| `audiences`        | `["regulars"]`                | for groups of people. The backend decides who belongs to which |
| `listingTypes`     | `["ticket"]`                  | on pages about these kinds of listing                          |
| `from` and `until` | `"2026-11-27T08:00:00+01:00"` | between two moments, also on a page that stays open            |

- **It protects nothing.** Everybody can read the configuration of a market. What somebody may do is decided on the server, as always.
- What isn't for somebody isn't loaded either. It loads when that changes, such as after signing in, and everything around it stays as it is.
- A condition with a mistake, or one this app doesn't know yet, shows the widget to **nobody**. Something for a few people must not turn up for all of them.
- The browser starts with the time at which the server drew the page, so both draw the same. Then it goes on with its own.

### When a widget is missing or breaks

Nothing is drawn, and the page closes the gap. With a `fallback`, that takes its place: when the widget doesn't exist here, is switched off, couldn't be loaded, or breaks while it is drawn. A fallback can have one too.

```json
{
  "widget": "discovery/recommendations/similar-listings",
  "fallback": { "widget": "blocks/text/rich-text" }
}
```

### Before anybody arranges a page

A page that is made of widgets says on its route how it starts, so it is complete without any setting:

```ts
resolve: {
  page: pageLayout('company-site/about/about-us', ABOUT_US);
}
```

- What a market arranges replaces it completely. Nothing the market took away comes back.
- A widget that is missing or switched off is skipped, as everywhere.
- The studio's editor opens with it, so people change what they see and not an empty page.

## Interactions

The same card can open a page in one market and a side panel in another. The card doesn't know which: it says "opened", and `core/interactions` looks up what that means here.

<!-- interactions -->

| When                | Options                                                                      |
| ------------------- | ---------------------------------------------------------------------------- |
| Opening a listing   | go to the page, quick view, side panel, expand in place, new tab             |
| Pointing at a card  | nothing, lift, second image, play video, show buttons                        |
| Swiping a card      | nothing, next image, save or skip, show actions                              |
| Adding to the bag   | message, open the bag, fly to the bag, go to checkout, count on the button   |
| Loading more        | pages, button, endless                                                       |
| Applying filters    | at once, with a button, with a result count                                  |
| Viewing images      | zoom on hover, magnifier, lightbox, pinch, swipe down to close               |
| Moving a carousel   | drag, arrows, dots, thumbnails, automatic, wheel                             |
| Opening menus       | click, hover, press and hold                                                 |
| Appearing on screen | nothing, fade, slide, scale, one after another                               |
| Scrolling           | normal, snap, pinned sections, shrinking header, hide header on the way down |
| Changing page       | nothing, fade, slide, picture grows into the next page                       |
| Showing feedback    | toast, inline, banner, dialog                                                |
| Confirming          | ask first, undo afterwards, hold to confirm                                  |
| Waiting             | skeleton, spinner, progress bar, blurred preview                             |
| Sharing             | system menu, own menu, copy link                                             |
| Searching           | as you type, on enter, full-screen                                           |
| Picking a variant   | update in place, slide to the image, open a sheet                            |

<!-- /interactions -->

## Who decides what

The most specific setting wins:

```mermaid
flowchart LR
  preset["Preset"] --> market["Market"] --> type["Page type<br/>all listing pages"] --> category["Category<br/>only tickets"] --> page["One page<br/>summer sale"] --> section["Section or widget"]
```

So a market can open listings in a side panel everywhere except for apartments, which get their own page. The studio always shows where a setting comes from, and can reset it.

## Presets

Few people want to make a hundred choices. A preset fills in all of them, and can be changed from there:

<!-- presets -->

| Preset            | Feels like                                  |
| ----------------- | ------------------------------------------- |
| Clean shop        | Lots of white space, few choices per screen |
| Dense marketplace | Many listings, tables, quick filters        |
| Magazine          | Stories first, large pictures               |
| Luxury            | Full-screen pictures, slow movement         |
| App-like          | Bottom tabs, sheets and swiping             |
| Map first         | Places before products                      |
| Auction house     | Live updates and countdowns                 |
| Trade counter     | Tables, bulk orders, keyboard use           |

<!-- /presets -->

## Screen sizes

Every layout has a phone design and a desktop design, and both are **the same component and the same HTML**. CSS switches between them, so the server can send one page to everyone and nothing jumps when it arrives or when a phone is turned. [Decision 19](decisions/0019-one-html-for-every-screen.md) says why.

| Example         | On a phone                         | On a desktop                       |
| --------------- | ---------------------------------- | ---------------------------------- |
| Bottom tabs     | The menu is a bar at the bottom    | The same menu is beside the page   |
| Filters beside  | A sheet that slides up             | A column that stays in view        |
| Resizable panes | Panes you swipe between            | Panes with a handle between them   |
| Bento           | One column with a large first tile | A grid with tiles of several sizes |
| Data table      | Each row is a card                 | A table                            |

- **Frames and page templates** follow the window. **Arrangements and widgets** follow the space they get, so a widget in a narrow column gets its narrow form even on a large screen.
- A market sets options for small space where it matters, such as `onPhone: swiper` or how many cards a swiper shows.
- `onPhone: first` or `last` on a section moves it to that end of its slot on a phone. That is CSS: the page stays one HTML, and not every browser takes the keyboard along. Use it where the order says nothing, not to repair a page.
- `only: phone` or `only: desktop` hides a widget on the other one. It is still in the page, so use it rarely.

## What keeps this working

Not every combination makes sense, so each part says what it accepts:

- **Fit:** a widget declares the widths it works in. The studio only offers slots where it fits.
- **Limits:** one pop-up at a time, one sticky bar per edge, and a warning when a page gets slow to load.
- **Checkout:** the look and template can change. The order and the required steps can't.
- **Accessibility isn't optional:**
  - anything that moves by itself for more than five seconds can be paused
  - people who ask their device for less motion get it, whatever the market chose
  - everything that can be dragged or swiped also has buttons
  - whatever opens on hover also opens with a click and the keyboard

"Fully customizable" ends at a client's own code or CSS. Shopify does allow custom CSS per section, but here it would depend on markup that changes with every update. If something is missing, it is added as a new option that every market can use.

## Sources

- [Shopify: JSON templates](https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates) and [sections](https://shopify.dev/docs/storefronts/themes/architecture/sections): templates, sections and settings as data
- [Airbnb's server-driven UI](https://www.infoq.com/news/2021/07/airbnb-server-driven-ui): layouts and their slots chosen by the backend
- [MDN: container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries): adapting to the space available
- WCAG on [moving content](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) and [dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
