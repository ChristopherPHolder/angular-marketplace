# Components

This is the plan the libraries are generated from. The numbers come from [`tools/map/map.json`](../tools/map/map.json), but most are counted by rule: a page of a certain kind is planned with a certain number of parts. Real pages will have more or fewer.

<!-- map -->

| Where                              | Components | How it is counted                                                                                  |
| ---------------------------------- | ---------: | -------------------------------------------------------------------------------------------------- |
| Pages                              |      1,763 | 496 pages, 7 or 8 parts each, depending on whether it is a list, a form or a detail page           |
| Widget designs                     |      3,877 | 597 named below, and five for each of the other 656 widgets: full, compact and three of its family |
| Widget loading states and settings |      1,682 | One of each per widget                                                                             |
| Seller forms                       |        455 | One per kit widget, to enter what it shows                                                         |
| Shared parts of domains            |      1,116 | 3 per domain, 6 per kit                                                                            |
| Fields                             |        364 | 52 types, shown in 7 places                                                                        |
| Layouts                            |        120 | 60 frames, page templates and arrangements, each with a loading state                              |
| Entities                           |        301 | 9 views each, and 22 more listing cards                                                            |
| Design system                      |        243 | 81 components with 2 inner parts each                                                              |
| Core                               |        107 | 32 chart parts, 16 printed documents and others                                                    |
| **Total**                          | **10,046** |                                                                                                    |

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

A market lists the categories it sells. A category picks a kit, its fields and its layouts, so one market can sell sneakers and concert tickets and show each properly.

```mermaid
flowchart TB
  market["<b>A market that sells everything</b>"] --> c1["Sneakers"] & c2["Concert tickets"] & c3["Apartments"]
  c1 --> k1["<b>kits/shoes</b><br/>size converter, width guide"]
  c2 --> k2["<b>kits/tickets</b><br/>seat map, view from the seat"]
  c3 --> k3["<b>kits/homes</b><br/>floor plan, commute time"]
  k1 & k2 & k3 --> page["<b>listing/details</b><br/>the same page for all three"]
```

A kit only adds widgets. Search, bag, orders and everything else are the same for every category. A category without a kit works too: its fields already give it cards, filters, specifications and a sell form.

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

The other 656 widgets belong to one of 37 families, by what they show. A market can put a family's designs in each other's place: all of them say the same. `tools/map/widget-families.txt` says which widget belongs where.

| Family     | What it is for                                | Designs besides full and compact | Widgets |
| ---------- | --------------------------------------------- | -------------------------------- | ------: |
| collection | several things of one kind                    | rows, carousel, table            |      27 |
| spotlight  | one thing worth a closer look                 | card, banner, one line           |      21 |
| progress   | something of your own, and how far it is      | card, way, one line              |      18 |
| stat       | a number, and how it moves                    | tile, chart, comparison          |      19 |
| chart      | numbers over time                             | bars, table, figures             |      28 |
| ranking    | who or what comes first                       | bars, table, podium              |      19 |
| counter    | how much waits for somebody                   | icon, bar, list                  |       4 |
| goal       | how far it is to the end                      | ring, thermometer, steps         |      11 |
| match      | a score, and what it is made of               | ring, bars, verdict              |      14 |
| scale      | where something stands on a scale             | steps, dial, badge               |      33 |
| form       | a question to somebody, or a wish             | panel, steps, one line           |      30 |
| check      | type something in, and get an answer          | panel, one line, examples        |      32 |
| calculator | numbers to play with, and what they come to   | sliders, breakdown, one line     |      38 |
| finder     | a few questions that end in advice            | one at a time, cards, short      |      10 |
| builder    | parts to choose, and their price together     | steps, tiles, receipt            |      11 |
| plans      | a few offers beside each other                | columns, table, picker           |      25 |
| slots      | moments to choose from                        | week, list, next free            |      14 |
| days       | free and taken days                           | two months, field, list          |       8 |
| records    | what the seller wrote down, row by row        | timeline, table, cards           |      36 |
| facts      | a few things to know                          | table, tiles, sentence           |      20 |
| checklist  | what is there, and what is missing            | columns, progress, one by one    |      21 |
| sizes      | one size in several systems                   | lookup, chips, cards             |       7 |
| season     | what happens in which month                   | strip, list, now                 |       8 |
| steps      | what happens after what                       | numbered, timeline, tabs         |      23 |
| explainer  | something to read, in short pieces            | accordion, boxes, tabs           |      15 |
| tags       | words that say enough                         | chips, columns, sentence         |      25 |
| drawing    | a picture with numbers on it                  | legend beside, one by one, table |      13 |
| scene      | how large it is, or how it looks in its place | slider, side by side, figures    |      11 |
| pictures   | pictures on a subject                         | strip, mosaic, one by one        |      13 |
| turn       | something seen from all sides                 | drag, slider, all sides          |       5 |
| player     | something to hear or to watch                 | large, playlist, bar             |      12 |
| map        | places, and what is there                     | map only, list first, cards      |      20 |
| picker     | one of several to choose                      | menu, list, tiles                |      23 |
| action     | one thing to do                               | icon, bar, card                  |      16 |
| notice     | something to know right now                   | bar, card, corner                |       9 |
| badge      | a promise somebody checked                    | seal, line, card                 |      16 |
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

## Kits

A kit is what one kind of product needs on top of the rest. There are 83. Each also has a card, a specification sheet, a filter group, a sell form section, a comparison column and a search result row.

| Kit                       | Widgets                                                                                                                                          | Pages                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `cars`                    | registration check, service history, mileage check, wheels and tyres, equipment list, emissions label, running costs, trade-in offer, test drive | book a test drive, trade-in quote                     |
| `motorcycles`             | riding position, licence class, modifications, engine sound, running costs, gear match                                                           | book a test ride                                      |
| `boats`                   | hull details, engine hours, berth finder, sea trial, rigging list, cruising range, survey report                                                 | book a sea trial, berth search                        |
| `trucks`                  | load capacity, axle layout, operating hours, lease calculator, tachograph record, body options                                                   | lease application                                     |
| `farm-machinery`          | attachment fit, working width, operating hours, field demo, season planner                                                                       | request a field demo                                  |
| `bicycles`                | frame size finder, component list, battery health, gear range, ride type match                                                                   | find my frame size                                    |
| `vehicle-parts`           | fits my vehicle, exploded diagram, part number lookup, old part return, fitting service                                                          | my vehicles, order a fitting                          |
| `homes`                   | floor plan, energy rating, neighbourhood, commute time, mortgage, open house, price per area, virtual tour, nearby schools, building facts       | virtual tour, mortgage application                    |
| `home-rentals`            | move-in date, tenant requirements, deposit breakdown, flatmates, application status, house rules                                                 | rental application, tenant profile                    |
| `commercial-property`     | yield calculator, permitted use, floor split, current tenants, footfall                                                                          | request a brochure                                    |
| `land`                    | plot map, soil report, building rights, utilities, boundaries                                                                                    | plot explorer                                         |
| `holiday-homes`           | stay calendar, guest picker, amenities, sleeping arrangement, cancellation terms, nightly price, local tips                                      | choose dates and guests, trip details                 |
| `fashion`                 | size guide, fit finder, complete the look, fabric and care, colour swatches, virtual try-on, model measurements                                  | virtual fitting room, my sizes                        |
| `shoes`                   | size converter, width guide, foot scan, sole details, pair condition                                                                             | foot scan                                             |
| `watches`                 | authenticity check, movement details, box and papers, service interval, wrist preview, reference lookup                                          | request an authenticity check                         |
| `jewellery`               | ring sizer, stone certificate, metal guide, engraving preview, stone comparison                                                                  | design a ring                                         |
| `luxury-bags`             | authenticity check, wear map, what fits inside, strap options, date code lookup                                                                  | request an authenticity check                         |
| `beauty`                  | shade finder, ingredients, skin routine, patch test advice, refill plan, results gallery                                                         | skin quiz, my routine                                 |
| `electronics`             | compatibility check, in the box, trade-in, setup help, warranty options, repair score, energy label                                              | trade-in quote, setup guide                           |
| `phones`                  | battery health, network lock, storage picker, plan bundle, device number check, camera samples                                                   | choose a plan, unlock request                         |
| `computers`               | build your own, benchmark chart, port overview, upgrade options, game performance                                                                | build a computer, my builds                           |
| `audio`                   | listening samples, frequency chart, room match, connection guide                                                                                 | room setup guide                                      |
| `cameras`                 | lens fit, shutter count, sample photos, sensor comparison, kit builder                                                                           | build a camera kit                                    |
| `games`                   | system requirements, age rating, trailer, gameplay clips, edition comparison, play time                                                          | my game library                                       |
| `software`                | plan comparison, licence picker, release notes, demo access, integrations, seat calculator                                                       | start a trial, my licences                            |
| `books`                   | look inside, edition picker, author card, reading level, series order                                                                            | read a sample                                         |
| `records`                 | track list, pressing details, sleeve grading, audio preview, discography                                                                         | my collection                                         |
| `courses`                 | curriculum, instructor, lesson preview, certificate, start dates, skills gained                                                                  | course player, my courses, course certificate         |
| `furniture`               | room preview, dimensions drawing, material samples, assembly, delivery access check, matching pieces                                             | room planner, design your own                         |
| `appliances`              | energy label, space check, noise level, installation, old appliance pickup, programme list                                                       | book an installation                                  |
| `home-decor`              | room scene, colour match, set builder, size on the wall                                                                                          | room designer                                         |
| `garden`                  | hardiness zone, planting calendar, light and water, grown size, pot match                                                                        | garden planner                                        |
| `building-materials`      | quantity calculator, technical sheet, pallet prices, unloading options, sample order                                                             | project calculator, request a bulk quote              |
| `tools`                   | battery platform, accessory fit, hire option, safety class, torque chart                                                                         | hire a tool                                           |
| `groceries`               | nutrition, allergens, freshness date, recipe ideas, substitutions, delivery slot, price per unit                                                 | weekly shop, shopping lists, choose a delivery slot   |
| `wine`                    | tasting notes, food pairing, vintage chart, region map, age check, drinking window                                                               | wine finder, my cellar                                |
| `restaurants`             | menu highlights, dish options, allergens, opening hours, table booking, meal builder, courier tracking                                           | menu, build your order, book a table, courier tracker |
| `pharmacy`                | dosage, interactions, prescription upload, ask a pharmacist, leaflet, repeat order                                                               | upload a prescription, my prescriptions               |
| `baby`                    | age guide, safety certificate, gift registry, size by age, recall check                                                                          | create a registry, gift registry                      |
| `toys`                    | age guide, piece count, play video, completeness check, safety marks                                                                             | present finder                                        |
| `pets`                    | breed profile, health tests, parents, temperament, adoption check, microchip check                                                               | adoption application, pet profile                     |
| `livestock`               | pedigree, performance records, vet check, movement video, herd details                                                                           | performance history, book a vet check                 |
| `art`                     | artist profile, provenance, view on your wall, edition details, certificate, framing options                                                     | virtual exhibition, commission request                |
| `antiques`                | period, condition map, restoration record, provenance, expert opinion                                                                            | request an expert opinion                             |
| `collectibles`            | grading, rarity report, price guide, set checklist, close-up viewer                                                                              | my collection, submit for grading                     |
| `coins`                   | metal content, grade scale, spot price, mint details                                                                                             | coin collection                                       |
| `handmade`                | maker story, personalisation, production time, material origin, custom request                                                                   | custom request form                                   |
| `tickets`                 | seat map, view from the seat, entry rules, ticket transfer, price tiers, line-up, venue map                                                      | choose your seats, my tickets, transfer a ticket      |
| `events`                  | agenda, speakers, ticket types, directions, add to calendar, attendees                                                                           | event programme, register for an event                |
| `travel`                  | itinerary, room picker, flight picker, what is included, weather, entry requirements                                                             | build a trip, itinerary, choose a room                |
| `experiences`             | time slot, meeting point, guide profile, what to bring, group price                                                                              | choose a time slot                                    |
| `jobs`                    | salary range, application form, company profile, benefits, skills match, interview steps                                                         | job application, my applications, applicant profile   |
| `freelancers`             | portfolio, service packages, rate card, availability, project brief, response time                                                               | write a project brief, project workspace              |
| `home-services`           | quote request, service area, licence check, work examples, time window, price estimate                                                           | request quotes, compare quotes                        |
| `healthcare`              | specialities, appointment, insurance accepted, clinic facilities, patient advice                                                                 | book an appointment, my appointments                  |
| `fitness`                 | class schedule, trainer, membership plans, equipment, trial class                                                                                | class timetable, my membership                        |
| `weddings`                | budget planner, supplier shortlist, guest count, mood board, date check                                                                          | wedding planner, guest list                           |
| `equipment-hire`          | hire calendar, damage cover, pickup checklist, price by duration, operator option                                                                | choose hire dates, hire agreement                     |
| `wholesale`               | volume prices, minimum order, sample request, lead time, trade terms, own label                                                                  | bulk order form, request trade terms                  |
| `industrial`              | technical drawing, certifications, spare parts, maintenance plan, data sheet                                                                     | request a technical quote, drawing viewer             |
| `energy`                  | solar estimate, tariff comparison, site survey, payback chart, subsidy finder                                                                    | solar planner, compare tariffs                        |
| `charity`                 | donation amount, goal progress, impact report, donor wall, monthly giving                                                                        | start a fundraiser, donation form                     |
| `gifts`                   | hamper builder, delivery date, message card, recipient quiz, wrapping options                                                                    | build a hamper, gift finder                           |
| `second-hand`             | condition grade, wear photos, reason for selling, original price, carbon saved                                                                   | sell in three photos                                  |
| `businesses`              | key figures, valuation, staff overview, confidentiality request, transition plan                                                                 | request the documents, data room                      |
| `websites`                | traffic proof, income proof, transfer steps, keyword value, technology used                                                                      | transfer a website                                    |
| `digital-files`           | licence terms, file formats, watermarked preview, download access, version history                                                               | my downloads                                          |
| `instruments`             | sound sample, playability, set-up service, serial number lookup, action and strings                                                              | book a trial                                          |
| `sports`                  | size chart, skill level, weather rating, team order, court or pitch type                                                                         | team order form                                       |
| `outdoor`                 | packing list, weight breakdown, season rating, route ideas, capacity                                                                             | trip packing planner                                  |
| `crafts`                  | project ideas, material calculator, pattern preview, difficulty, colour substitutes                                                              | project planner                                       |
| `flowers`                 | delivery date, bouquet size, message card, care tips, vase options                                                                               | build a bouquet                                       |
| `mobile-plans`            | coverage map, plan comparison, number transfer, data calculator, roaming                                                                         | move my number, compare plans                         |
| `campers`                 | sleeping layout, tank sizes, towing match, pitch finder, off-grid power, height and weight limits                                                | plan a route, book a test drive                       |
| `aircraft`                | flight hours, maintenance log, avionics list, range map, inspection dates                                                                        | request a logbook review                              |
| `parking-and-storage`     | access hours, space dimensions, security features, height limits, contract length                                                                | choose a space                                        |
| `office-supplies`         | pack sizes, printer match, bulk discount, reorder reminder                                                                                       | quick order form                                      |
| `party-and-costumes`      | theme match, guest quantities, costume size guide, hire or buy                                                                                   | party planner                                         |
| `medical-equipment`       | certification, compatibility check, hygiene grade, training material, service plan                                                               | request a prescription check                          |
| `performers`              | sample set, availability, technical needs, repertoire, travel cost                                                                               | book an artist                                        |
| `care-services`           | carer profile, visit schedule, qualifications, care level, family notes                                                                          | request a care visit                                  |
| `tutoring`                | subjects and levels, tutor profile, lesson calendar, exam results, teaching material                                                             | book a lesson                                         |
| `translation-and-writing` | language pairs, word count price, sample text, turnaround time, specialist fields                                                                | request a text quote                                  |

## Fields

The catalog describes a product with fields. Each of the 52 types has a component for each of 7 places: display, card label, filter, form input, comparison cell, table cell, settings.

text, long text, number, measurement, dimensions, weight, volume, price, price range, percentage, yes or no, single choice, multiple choice, colour, size, date, date range, time, duration, opening hours, year, rating, grade, country, place, address, distance, phone number, email address, link, file, image, video, audio, model file, certificate, person, company, brand, serial number, barcode, language, age range, energy class, material mix, nutrition table, tags, quantity, unit price, schedule, recurring price, coordinates.

<!-- /lists -->
