# Components

This is the plan the libraries are generated from. The numbers come from [`tools/map/map.json`](../tools/map/map.json), but most are counted by rule: a page of a certain kind is planned with a certain number of parts. Real pages will have more or fewer.

<!-- map -->

| Where                              | Components | How it is counted                                                                                  |
| ---------------------------------- | ---------: | -------------------------------------------------------------------------------------------------- |
| Pages                              |      1,567 | 395 pages, 7 or 8 parts each, depending on whether it is a list, a form or a detail page           |
| Widget designs                     |      2,057 | 597 named below, and five for each of the other 292 widgets: full, compact and three of its family |
| Widget loading states and settings |        954 | One of each per widget                                                                             |
| Shared parts of domains            |        693 | 3 per domain                                                                                       |
| Fields                             |        364 | 52 types, shown in 7 places                                                                        |
| Layouts                            |        120 | 60 frames, page templates and arrangements, each with a loading state                              |
| Entities                           |        301 | 9 views each, and 22 more listing cards                                                            |
| Design system                      |        243 | 81 components with 2 inner parts each                                                              |
| Core                               |        107 | 32 chart parts, 16 printed documents and others                                                    |
| **Total**                          |  **6,424** |                                                                                                    |

<!-- /map -->

Icons, tests and pages made only of configuration aren't counted.

## Widgets, designs and settings

A widget does one job. A **design** is one way of showing it. The layout picks both:

```json
{
  "widget": "blocks.listing-carousel",
  "design": "coverflow",
  "options": { "listings": "trending", "autoplay": false, "perView": 4 }
}
```

```mermaid
flowchart LR
  layout["Layout<br/>listing-carousel, coverflow"] --> widget["<b>widget-listing-carousel</b><br/>loads the listings"]
  widget -->|"import()"| chosen["<b>coverflow</b>"]
  widget -.- rest["peek, centred, stepped, two rows,<br/>auto-scroll, full bleed<br/><i>not downloaded</i>"]
  widget -->|"while loading"| skeleton["<b>skeleton</b>"]
  studio["Studio"] -->|"only for staff"| settings["<b>settings</b><br/>design, listings, autoplay"]
```

- A design is a component only when its **template** is different. Other colors, spacing or corners are the theme's job.
- All designs of a widget take the same data, so switching never loses anything.
- Only the chosen design is downloaded.
- Skeletons match the size of what they stand for, so pages don't jump.

## Selling anything

A market lists the categories it sells. A category picks its fields, its widgets with their options, and its layouts. One market can sell sneakers and concert tickets and show each properly, and a new kind of product needs no code.

```mermaid
flowchart TB
  market["<b>A market that sells everything</b>"] --> c1["Sneakers"] & c2["Concert tickets"] & c3["Apartments"]
  c1 --> k1["<b>Configuration</b><br/>size converter: EU, UK, US<br/>level: how worn they are"]
  c2 --> k2["<b>Configuration</b><br/>seat map: the venue<br/>programme: who plays when"]
  c3 --> k3["<b>Configuration</b><br/>floor plan<br/>class label: energy, A+ to H"]
  k1 & k2 & k3 --> product["<b>product</b><br/>widgets by what they do, not by what is sold"] --> page["<b>listing/details</b><br/>the same page for all three"]
```

The widgets are in the `product` area. No library there is named after a product: the scale that shows the energy class of a house also shows the grade of a coin. Search, bag, orders and everything else are the same for every category. A category without such widgets works too: its fields already give it cards, filters, specifications and a sell form.

## Ads

Ads are ordinary widgets in `blocks/ads`. `advertising` decides which campaign fills a slot, and `core/tracking` counts views and clicks.

- Every ad carries a label saying it is one.
- A slot keeps its size when there is no ad, or shows a house ad.
- Ads load after the page's own content.
- Personal ads need consent, from `account/privacy`.

## Designs by widget

<!-- lists -->

| Widget               | From                        | Designs                                                                            |
| -------------------- | --------------------------- | ---------------------------------------------------------------------------------- |
| hero                 | `discovery/landing`         | search first, image, video, product, personal                                      |
| category menu        | `discovery/categories`      | tree, tiles, columns, icons                                                        |
| category grid        | `discovery/categories`      | equal, bento, circles                                                              |
| collection carousel  | `discovery/collections`     | cards, covers, stacked                                                             |
| collection grid      | `discovery/collections`     | covers, mosaic, rows                                                               |
| similar listings     | `discovery/recommendations` | carousel, grid, list, comparison                                                   |
| bought together      | `discovery/recommendations` | equation, list, bundle                                                             |
| deal of the day      | `discovery/deals`           | hero, tile, strip                                                                  |
| deal countdown       | `discovery/deals`           | numbers, bar, flip clock                                                           |
| result list          | `search/results`            | rows, compact rows, detailed rows, table                                           |
| result grid          | `search/results`            | small tiles, large tiles, masonry, mosaic, featured first, images only             |
| result map           | `search/results`            | split, full screen, clusters, list on top                                          |
| result gallery       | `search/results`            | swipe deck, full-screen feed, wall, video reel                                     |
| result calendar      | `search/results`            | month, week, agenda                                                                |
| result comparison    | `search/results`            | side by side, matrix                                                               |
| grouped results      | `search/results`            | by category, by price, by distance, by seller                                      |
| no results           | `search/results`            | change the search, similar, set an alert                                           |
| sort menu            | `search/results`            | list, chips, sheet                                                                 |
| search bar           | `search/query`              | simple, with category, with place and dates, segmented, overlay, conversational    |
| suggestions          | `search/query`              | text, with images, grouped, trending                                               |
| recent searches      | `search/query`              | full, chips, sentence                                                              |
| spelling correction  | `search/query`              | full, bar, card                                                                    |
| filter panel         | `search/filters`            | sidebar, drawer, top bar, full screen, step by step                                |
| active filters       | `search/filters`            | chips, summary                                                                     |
| price histogram      | `search/filters`            | bars, simple range                                                                 |
| gallery              | `listing/details`           | thumbnails beside, thumbnails below, grid, scroller, zoom, full bleed, video first |
| key facts            | `listing/details`           | icons, table, chips, cards                                                         |
| specifications       | `listing/details`           | table, grouped, tabs, accordion, highlights                                        |
| description          | `listing/details`           | plain, expandable, tabs                                                            |
| share menu           | `listing/details`           | menu, sheet, with a code to scan                                                   |
| rating summary       | `listing/reviews`           | stars, breakdown, by topic                                                         |
| review list          | `listing/reviews`           | cards, compact, with photos                                                        |
| seller card          | `listing/sellers`           | compact, detailed, banner, with map                                                |
| variant picker       | `listing/variants`          | swatches, dropdown, images, matrix, buttons                                        |
| buy box              | `purchase/bag`              | stacked, sticky bar, inline, sheet, with plans                                     |
| bag summary          | `purchase/bag`              | drawer, panel, mini                                                                |
| bid box              | `purchase/auctions`         | simple, live, sealed, with proxy bids                                              |
| countdown            | `purchase/auctions`         | numbers, ring, bar                                                                 |
| order summary        | `purchase/checkout`         | side, collapsed, receipt                                                           |
| sponsored listings   | `advertising/boosts`        | in a grid, in a list, carousel, top spot                                           |
| contact seller       | `communication/messages`    | form, chat, phone number, call me back                                             |
| notification bell    | `communication/inbox`       | menu, side panel, full screen                                                      |
| story strip          | `community/stories`         | circles, cards, full screen                                                        |
| market switcher      | `studio/markets`            | menu, tiles                                                                        |
| theme preview        | `studio/themes`             | live page, palette                                                                 |
| layout preview       | `studio/layouts`            | live page, outline                                                                 |
| screen size preview  | `studio/layouts`            | beside each other, one at a time                                                   |
| widget picker        | `studio/widget-library`     | list, tiles                                                                        |
| attribute preview    | `studio/catalog`            | everywhere, form only                                                              |
| missing translations | `studio/texts`              | list, count                                                                        |
| unpublished changes  | `studio/publishing`         | list, count                                                                        |
| module status        | `studio/modules`            | list, count                                                                        |
| preset preview       | `studio/presets`            | live page, summary                                                                 |
| interaction preview  | `studio/interactions`       | live page, summary                                                                 |

## Families of designs

The other 292 widgets belong to one of 37 families, by what they show. A market can put a family's designs in each other's place: all of them say the same. `tools/map/widget-families.txt` says which widget belongs where.

| Family     | What it is for                                | Designs besides full and compact | Widgets |
| ---------- | --------------------------------------------- | -------------------------------- | ------: |
| collection | several things of one kind                    | rows, carousel, table            |      28 |
| spotlight  | one thing worth a closer look                 | card, banner, one line           |      12 |
| progress   | something of your own, and how far it is      | card, way, one line              |      19 |
| stat       | a number, and how it moves                    | tile, chart, comparison          |      13 |
| chart      | numbers over time                             | bars, table, figures             |      17 |
| ranking    | who or what comes first                       | bars, table, podium              |      13 |
| counter    | how much waits for somebody                   | icon, bar, list                  |       4 |
| goal       | how far it is to the end                      | ring, thermometer, steps         |       7 |
| match      | a score, and what it is made of               | ring, bars, verdict              |       5 |
| scale      | where something stands on a scale             | steps, dial, badge               |      11 |
| form       | a question to somebody, or a wish             | panel, steps, one line           |      16 |
| check      | type something in, and get an answer          | panel, one line, examples        |      11 |
| calculator | numbers to play with, and what they come to   | sliders, breakdown, one line     |      11 |
| finder     | a few questions that end in advice            | one at a time, cards, short      |       3 |
| builder    | parts to choose, and their price together     | steps, tiles, receipt            |       2 |
| plans      | a few offers beside each other                | columns, table, picker           |       7 |
| slots      | moments to choose from                        | week, list, next free            |       3 |
| days       | free and taken days                           | two months, field, list          |       2 |
| records    | what the seller wrote down, row by row        | timeline, table, cards           |       8 |
| facts      | a few things to know                          | table, tiles, sentence           |       2 |
| checklist  | what is there, and what is missing            | columns, progress, one by one    |       9 |
| sizes      | one size in several systems                   | lookup, chips, cards             |       2 |
| season     | what happens in which month                   | strip, list, now                 |       3 |
| steps      | what happens after what                       | numbered, timeline, tabs         |       3 |
| explainer  | something to read, in short pieces            | accordion, boxes, tabs           |       6 |
| tags       | words that say enough                         | chips, columns, sentence         |       5 |
| drawing    | a picture with numbers on it                  | legend beside, one by one, table |       4 |
| scene      | how large it is, or how it looks in its place | slider, side by side, figures    |       3 |
| pictures   | pictures on a subject                         | strip, mosaic, one by one        |       4 |
| turn       | something seen from all sides                 | drag, slider, all sides          |       3 |
| player     | something to hear or to watch                 | large, playlist, bar             |       2 |
| map        | places, and what is there                     | map only, list first, cards      |      10 |
| picker     | one of several to choose                      | menu, list, tiles                |      14 |
| action     | one thing to do                               | icon, bar, card                  |      12 |
| notice     | something to know right now                   | bar, card, corner                |      10 |
| badge      | a promise somebody checked                    | seal, line, card                 |       7 |
| trail      | the way back up                               | chips, back link, menu           |       1 |

## Blocks

Sections that fit on any page: 19 groups, 131 blocks and 417 designs.

| Widget                      | From                     | Designs                                                              |
| --------------------------- | ------------------------ | -------------------------------------------------------------------- |
| announcement strip          | `blocks/banners`         | single line, rotating, with countdown, with buttons                  |
| image banner                | `blocks/banners`         | full width, split, overlay, framed, two images                       |
| promo tile                  | `blocks/banners`         | square, wide, tall, stacked                                          |
| sticky banner               | `blocks/banners`         | bottom bar, corner card, side tab                                    |
| category banner             | `blocks/banners`         | with chips, with image map, with top sellers                         |
| app download                | `blocks/banners`         | store buttons, scan a code, phone preview                            |
| sign-in nudge               | `blocks/banners`         | inline, card, bar                                                    |
| search hero                 | `blocks/heroes`          | centred, split, with categories, with map, conversational            |
| video hero                  | `blocks/heroes`          | background, framed, loop with text                                   |
| slider hero                 | `blocks/heroes`          | fade, slide, stacked cards, with thumbnails, with progress           |
| product hero                | `blocks/heroes`          | single, trio, hotspots, exploded view                                |
| editorial hero              | `blocks/heroes`          | magazine, quote, portrait, index                                     |
| event hero                  | `blocks/heroes`          | countdown, line-up, poster                                           |
| listing carousel            | `blocks/carousels`       | peek, centred, stepped, two rows, auto-scroll, coverflow, full bleed |
| category rail               | `blocks/carousels`       | icons, images, pills, tiles                                          |
| logo carousel               | `blocks/carousels`       | marquee, paged                                                       |
| story rail                  | `blocks/carousels`       | circles, portrait cards, bubbles                                     |
| video reel                  | `blocks/carousels`       | vertical, horizontal, with products                                  |
| before and after            | `blocks/carousels`       | horizontal, vertical, fade                                           |
| card stack                  | `blocks/carousels`       | swipe to decide, fan, pile                                           |
| thumbnail swiper            | `blocks/carousels`       | side, bottom, dots, filmstrip                                        |
| review carousel             | `blocks/carousels`       | cards, quotes, with photos                                           |
| tabbed carousel             | `blocks/carousels`       | tabs above, tabs beside, pills                                       |
| listing grid                | `blocks/grids`           | even, masonry, featured first, mosaic, alternating, infinite         |
| category tiles              | `blocks/grids`           | equal, bento, circles, text over image                               |
| brand wall                  | `blocks/grids`           | logos, cards, alphabetical                                           |
| lookbook                    | `blocks/grids`           | hotspots, spread, collage, scroll story                              |
| bento                       | `blocks/grids`           | four, six, eight                                                     |
| seller grid                 | `blocks/grids`           | cards, faces, shopfronts                                             |
| leaderboard                 | `blocks/ads`             | static, animated, expandable                                         |
| skyscraper                  | `blocks/ads`             | static, sticky, double                                               |
| rectangle                   | `blocks/ads`             | static, carousel, video                                              |
| billboard                   | `blocks/ads`             | static, video, interactive                                           |
| native card                 | `blocks/ads`             | in a grid, in a list, in an article, in a feed                       |
| search ad                   | `blocks/ads`             | top result, side, bottom                                             |
| interstitial                | `blocks/ads`             | full screen, sheet, between pages                                    |
| video ad                    | `blocks/ads`             | in player, in page, vertical                                         |
| shoppable ad                | `blocks/ads`             | collection, hotspots, countdown                                      |
| page takeover               | `blocks/ads`             | background, header, side rails                                       |
| reminder ad                 | `blocks/ads`             | last viewed, bag, price drop                                         |
| playable ad                 | `blocks/ads`             | scratch, spin, memory                                                |
| map pin ad                  | `blocks/ads`             | pin, card                                                            |
| house ad                    | `blocks/ads`             | tile, bar                                                            |
| ad label                    | `blocks/ads`             | badge, line, info sheet                                              |
| image block                 | `blocks/media`           | plain, caption, duo, trio                                            |
| gallery block               | `blocks/media`           | lightbox, mosaic, strip, zoom                                        |
| video block                 | `blocks/media`           | player, playlist, chapters, background                               |
| audio block                 | `blocks/media`           | player, playlist, waveform                                           |
| model viewer                | `blocks/media`           | spin, full screen, in your room                                      |
| panorama                    | `blocks/media`           | drag, tour, hotspots                                                 |
| image map                   | `blocks/media`           | pins, areas, steps                                                   |
| testimonials                | `blocks/social-proof`    | wall, single, video, quote pairs                                     |
| rating bar                  | `blocks/social-proof`    | stars, score, breakdown                                              |
| press logos                 | `blocks/social-proof`    | row, quotes                                                          |
| trust badges                | `blocks/social-proof`    | row, cards, icons                                                    |
| activity ticker             | `blocks/social-proof`    | toast, line, list                                                    |
| customer photos             | `blocks/social-proof`    | grid, wall, carousel                                                 |
| counters                    | `blocks/social-proof`    | row, cards, rings                                                    |
| awards                      | `blocks/social-proof`    | row, shelf                                                           |
| rich text                   | `blocks/text`            | single column, two columns, with side note                           |
| quote                       | `blocks/text`            | large, with portrait, pull quote                                     |
| questions and answers block | `blocks/text`            | accordion, two columns, with search, by topic                        |
| steps                       | `blocks/text`            | numbered, path, tabs, with images                                    |
| text table                  | `blocks/text`            | plain, striped, comparison                                           |
| timeline                    | `blocks/text`            | vertical, horizontal, alternating                                    |
| contents list               | `blocks/text`            | side, top, floating                                                  |
| glossary                    | `blocks/text`            | list, cards                                                          |
| button row                  | `blocks/calls-to-action` | centred, split, with note                                            |
| newsletter                  | `blocks/calls-to-action` | inline, pop-up, side, with incentive                                 |
| contact card                | `blocks/calls-to-action` | person, shop, department                                             |
| sell your item              | `blocks/calls-to-action` | price estimate, photo first, simple                                  |
| call me back                | `blocks/calls-to-action` | form, time picker                                                    |
| download card               | `blocks/calls-to-action` | file, app, guide                                                     |
| join block                  | `blocks/calls-to-action` | community, membership, waiting list                                  |
| sale countdown              | `blocks/offers`          | numbers, flip clock, bar                                             |
| coupon card                 | `blocks/offers`          | code, tear-off, scratch                                              |
| flash sale                  | `blocks/offers`          | strip, carousel, progress                                            |
| bundle offer                | `blocks/offers`          | list, equation, builder                                              |
| prize wheel                 | `blocks/offers`          | wheel, slots, cards                                                  |
| price drops                 | `blocks/offers`          | list, grid, chart                                                    |
| reward progress             | `blocks/offers`          | bar, steps, ring                                                     |
| gift finder                 | `blocks/offers`          | quiz, sliders, people                                                |
| page header                 | `blocks/navigation`      | centred, split, compact, transparent, two rows                       |
| mega menu                   | `blocks/navigation`      | columns, images, tabs, promoted                                      |
| mobile menu                 | `blocks/navigation`      | drill-down, accordion, full screen                                   |
| tab bar                     | `blocks/navigation`      | icons, labels, with action                                           |
| footer                      | `blocks/navigation`      | columns, minimal, with newsletter, with map                          |
| side navigation             | `blocks/navigation`      | tree, sections, icons                                                |
| quick links                 | `blocks/navigation`      | chips, cards, icons                                                  |
| page anchors                | `blocks/navigation`      | bar, dots                                                            |
| survey                      | `blocks/questionnaires`  | one at a time, grid, chat                                            |
| quiz                        | `blocks/questionnaires`  | images, sliders, true or false                                       |
| poll                        | `blocks/questionnaires`  | bars, images, live                                                   |
| enquiry                     | `blocks/questionnaires`  | short, guided, with files                                            |
| request a booking           | `blocks/questionnaires`  | calendar, slots, range                                               |
| rating request              | `blocks/questionnaires`  | stars, faces, scale                                                  |
| comparison table            | `blocks/comparisons`     | sticky header, cards, differences only, scorecard                    |
| plan table                  | `blocks/comparisons`     | columns, toggle, feature list                                        |
| versus                      | `blocks/comparisons`     | split, radar, verdict                                                |
| buying guide                | `blocks/comparisons`     | decision tree, checklist, ranges                                     |
| store locator               | `blocks/places`          | map and list, list, full map                                         |
| area map                    | `blocks/places`          | outline, heat, pins                                                  |
| route                       | `blocks/places`          | map, steps                                                           |
| delivery area               | `blocks/places`          | checker, map                                                         |
| branch card                 | `blocks/places`          | hours, directions, team                                              |
| activity feed               | `blocks/feeds`           | list, grouped, compact                                               |
| article list                | `blocks/feeds`           | cards, rows, magazine, headlines                                     |
| social feed                 | `blocks/feeds`           | grid, masonry, slider                                                |
| mixed feed                  | `blocks/feeds`           | endless, sections                                                    |
| live stream                 | `blocks/feeds`           | player and chat, schedule, replays                                   |
| figure row                  | `blocks/numbers`         | plain, with trend, with icon                                         |
| chart block                 | `blocks/numbers`         | line, bars, donut, area                                              |
| ranking                     | `blocks/numbers`         | table, podium, bars                                                  |
| progress block              | `blocks/numbers`         | bar, ring, thermometer                                               |
| price ticker                | `blocks/numbers`         | line, cards, board                                                   |
| calculator                  | `blocks/tools`           | sliders, form, steps                                                 |
| product builder             | `blocks/tools`           | steps, drag and drop, live preview                                   |
| hotspot image               | `blocks/tools`           | tooltips, side panel, zoom                                           |
| room planner                | `blocks/tools`           | floor, wall                                                          |
| colour picker block         | `blocks/tools`           | swatches, from a photo, palette                                      |
| reveal game                 | `blocks/tools`           | scratch, flip, advent calendar                                       |
| shop header                 | `blocks/shopfronts`      | cover photo, video, logo only                                        |
| about the shop              | `blocks/shopfronts`      | story, facts, team                                                   |
| shop collections            | `blocks/shopfronts`      | tabs, tiles, shelves                                                 |
| shop policies               | `blocks/shopfronts`      | list, accordion, cards                                               |
| shop hours                  | `blocks/shopfronts`      | table, open now, calendar                                            |
| not found                   | `blocks/notices`         | with search, with picks, plain                                       |
| maintenance                 | `blocks/notices`         | countdown, message, status list                                      |
| coming soon                 | `blocks/notices`         | sign-up, countdown, teaser                                           |
| age check                   | `blocks/notices`         | date, yes or no, document                                            |
| country choice              | `blocks/notices`         | list, map, suggestion                                                |

## Fields

The catalog describes a product with fields. Each of the 52 types has a component for each of 7 places: display, card label, filter, form input, comparison cell, table cell, settings.

text, long text, number, measurement, dimensions, weight, volume, price, price range, percentage, yes or no, single choice, multiple choice, colour, size, date, date range, time, duration, opening hours, year, rating, grade, country, place, address, distance, phone number, email address, link, file, image, video, audio, model file, certificate, person, company, brand, serial number, barcode, language, age range, energy class, material mix, nutrition table, tags, quantity, unit price, schedule, recurring price, coordinates.

<!-- /lists -->
