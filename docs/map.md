# The map

One app that can become any marketplace and sell anything: sneakers, homes, concert tickets, groceries, tractors, or all of them at once. The backend sends a configuration that says what is sold, how it looks, which features exist and where the data comes from. Such a configuration is called a **market**.

[`tools/map/map.json`](../tools/map/map.json) says what the areas and domains are for, and who may open them. `npm run map` checks it, and writes the lists on this page from it and from the code. Change those, not the lists.

## The main pieces

<!-- pieces -->

```mermaid
flowchart TB
  app["<b>App</b><br/>loads the market, knows every area"]
  subgraph areas["74 areas"]
    direction LR
    buying["<b>Buying</b><br/>discovery<br/>search<br/>listing<br/>purchase<br/>orders<br/>business<br/>procurement<br/>sourcing<br/>organization"]
    selling["<b>Selling</b><br/>selling<br/>insights<br/>earnings<br/>advertising<br/>contract-pricing<br/>quoting<br/>recurring<br/>seller-success<br/>catalog-ops<br/>wholesale"]
    everyone["<b>For everyone</b><br/>services<br/>account<br/>communication<br/>community<br/>blocks<br/>product<br/>company-site<br/>learning<br/>live<br/>rentals<br/>field-service"]
    market["<b>Running a market</b><br/>studio<br/>analytics<br/>operations<br/>trust-safety<br/>commissions<br/>seller-relations<br/>reporting<br/>personalization<br/>merchandising<br/>rules-engine<br/>rewards<br/>records"]
    company["<b>Running the company</b><br/>warehouse<br/>fleet<br/>stores<br/>purchasing<br/>product-data<br/>customers<br/>finance<br/>compliance<br/>staff<br/>repairs<br/>saleroom<br/>content<br/>marketing<br/>automation<br/>documents<br/>venues<br/>fulfilment<br/>returns-center<br/>shipping-desk<br/>cross-border<br/>insurance<br/>helpdesk<br/>projects<br/>planning<br/>facilities<br/>quality<br/>sustainability<br/>treasury"]
    platform["<b>Running the platform</b><br/>developers<br/>platform<br/>integrations<br/>identity"]
    buying ~~~ selling ~~~ everyone ~~~ market ~~~ company ~~~ platform
  end
  entities["<b>Entities</b><br/>listing, order, user, seller and 106 more"]
  core["<b>Core</b><br/>configuration, widgets, notifications and 38 more"]
  base["<b>Design system</b> and <b>toolkit</b><br/>buttons, dialogs, money, dates"]
  sources["<b>Sources</b>, on the server<br/>16 outside systems"]
  app --> areas --> entities --> core --> base
  app --> sources --> entities
```

<!-- /pieces -->

Arrows are imports. A layer may import any layer below it, never one above. **Areas never import each other**: they meet through entities, and through the widgets, actions and notifications in [the core](core.md). [Connections](connections.md) lists where they meet.

The groups only sort the areas by activity. They aren't kinds of user: the same person can buy and sell.

## Inside a domain

Folders follow `libs/<area>/<domain>/<part>`:

```mermaid
flowchart TB
  subgraph d["libs/listing/reviews"]
    direction TB
    shell["<b>feature-shell</b><br/>routes"] --> pages["<b>feature-all-reviews</b><br/><b>feature-write-a-review</b>"]
    widgets["<b>widget-rating-summary</b><br/><b>widget-review-list</b><br/><b>widget-review-photos</b>"]
    pages --> ui & data
    widgets --> ui & data
    ui["<b>ui</b>"]
    data["<b>data-access</b>"]
    testing["<b>testing</b>"] --> data
  end
  router(["Router"]) -. opens .-> shell
  host(["Widget host"]) -. loads by name .-> widgets
  ui & data --> review["<b>entities/review</b>"]
```

What domains have in common isn't in them. A list, a form or the page of one thing is a shared page of `core/kinds`, which the routes only describe. A widget that is a shared one with other options stands in `registration/src/lib/presets.ts`. So most domains have fewer parts than this one. [Decision 32](decisions/0032-describe-dont-generate.md) says why.

## How big it is

An area is one library with many [parts](architecture.md#libraries-and-their-parts). [Decision 28](decisions/0028-one-library-per-area.md) explains when it is more than one.

<!-- size -->

| Piece                                                       | Part of              | Domains |     Pages |   Widgets | Libraries |     Parts | Components |
| ----------------------------------------------------------- | -------------------- | ------: | --------: | --------: | --------: | --------: | ---------: |
| [`discovery`](#discovery)                                   | Buying               |      10 |        16 |        27 |         1 |        68 |         50 |
| [`search`](#search)                                         | Buying               |      11 |        12 |        29 |         1 |        63 |         55 |
| [`listing`](#listing)                                       | Buying               |      12 |        14 |        34 |         1 |        70 |         86 |
| [`purchase`](#purchase)                                     | Buying               |      12 |        21 |        22 |         1 |        70 |         53 |
| [`orders`](#orders)                                         | Buying               |      11 |        20 |        12 |         1 |        78 |         92 |
| [`selling`](#selling)                                       | Selling              |      14 |        29 |        17 |        16 |       104 |        108 |
| [`insights`](#insights)                                     | Selling              |      13 |        20 |        17 |         1 |        48 |         18 |
| [`earnings`](#earnings)                                     | Selling              |       6 |        13 |         4 |         1 |        16 |          4 |
| [`advertising`](#advertising)                               | Selling              |       5 |         7 |         6 |         1 |        16 |          5 |
| [`services`](#services)                                     | For everyone         |       8 |        15 |         9 |         1 |        64 |         56 |
| [`account`](#account)                                       | For everyone         |      10 |        24 |        10 |         1 |        59 |         51 |
| [`communication`](#communication)                           | For everyone         |       8 |        15 |        12 |         1 |        33 |         25 |
| [`community`](#community)                                   | For everyone         |       5 |        12 |         5 |         1 |        12 |          2 |
| [`blocks`](#blocks)                                         | For everyone         |      15 |         0 |        59 |         1 |        82 |        100 |
| [`product`](#product)                                       | For everyone         |      25 |        31 |        92 |        27 |       155 |        115 |
| [`warehouse`](#warehouse)                                   | Running the company  |      10 |        22 |         9 |         1 |        22 |          1 |
| [`fleet`](#fleet)                                           | Running the company  |      10 |        22 |         8 |         1 |        22 |          1 |
| [`stores`](#stores)                                         | Running the company  |      10 |        21 |         8 |         1 |        22 |          2 |
| [`purchasing`](#purchasing)                                 | Running the company  |      10 |        22 |         9 |         1 |        21 |          0 |
| [`product-data`](#product-data)                             | Running the company  |      10 |        21 |         7 |         1 |        22 |          1 |
| [`customers`](#customers)                                   | Running the company  |      10 |        22 |         7 |         1 |        22 |          1 |
| [`finance`](#finance)                                       | Running the company  |      10 |        21 |        10 |         1 |        22 |          2 |
| [`business`](#business)                                     | Buying               |       9 |        17 |         8 |         1 |        23 |          3 |
| [`compliance`](#compliance)                                 | Running the company  |      10 |        24 |         8 |         1 |        21 |          0 |
| [`staff`](#staff)                                           | Running the company  |      10 |        22 |         8 |         1 |        22 |          1 |
| [`repairs`](#repairs)                                       | Running the company  |      10 |        20 |         8 |         1 |        24 |          4 |
| [`saleroom`](#saleroom)                                     | Running the company  |      10 |        23 |         8 |         1 |        21 |          0 |
| [`content`](#content)                                       | Running the company  |      15 |        36 |         7 |         1 |        52 |         51 |
| [`marketing`](#marketing)                                   | Running the company  |      14 |        40 |        11 |         1 |        32 |          2 |
| [`company-site`](#company-site)                             | For everyone         |      14 |        36 |        31 |         1 |        71 |         50 |
| [`developers`](#developers)                                 | Running the platform |      12 |        27 |         6 |         1 |        26 |          1 |
| [`automation`](#automation)                                 | Running the company  |      10 |        23 |         5 |         1 |        36 |         17 |
| [`learning`](#learning)                                     | For everyone         |      10 |        21 |         6 |         1 |        21 |          0 |
| [`documents`](#documents)                                   | Running the company  |      10 |        24 |         3 |         1 |        21 |          0 |
| [`live`](#live)                                             | For everyone         |      10 |        18 |         5 |         1 |        21 |          0 |
| [`venues`](#venues)                                         | Running the company  |      14 |        32 |         4 |         1 |        52 |         62 |
| [`studio`](#studio)                                         | Running a market     |      21 |        55 |        22 |        22 |       107 |        106 |
| [`analytics`](#analytics)                                   | Running a market     |      11 |        16 |        12 |         1 |        35 |         12 |
| [`operations`](#operations)                                 | Running a market     |      15 |        32 |         7 |         1 |        58 |         38 |
| [`platform`](#platform)                                     | Running the platform |       6 |        10 |         6 |         1 |        13 |          0 |
| [`procurement`](#procurement)                               | Buying               |      12 |        60 |        36 |         1 |        26 |          1 |
| [`sourcing`](#sourcing)                                     | Buying               |      12 |        60 |        36 |         1 |        26 |          1 |
| [`organization`](#organization)                             | Buying               |      12 |        60 |        36 |         1 |        25 |          0 |
| [`contract-pricing`](#contract-pricing)                     | Selling              |      12 |        60 |        36 |         1 |        28 |          3 |
| [`quoting`](#quoting)                                       | Selling              |      12 |        60 |        36 |         1 |        27 |          2 |
| [`recurring`](#recurring)                                   | Selling              |      12 |        60 |        36 |         1 |        26 |          1 |
| [`seller-success`](#seller-success)                         | Selling              |      12 |        60 |        36 |         1 |        28 |          3 |
| [`catalog-ops`](#catalog-ops)                               | Selling              |      12 |        60 |        36 |         1 |        27 |          2 |
| [`wholesale`](#wholesale)                                   | Selling              |      12 |        60 |        36 |         1 |        25 |          0 |
| [`trust-safety`](#trust-safety)                             | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`commissions`](#commissions)                               | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`seller-relations`](#seller-relations)                     | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`integrations`](#integrations)                             | Running the platform |      12 |        60 |        36 |         1 |        25 |          0 |
| [`identity`](#identity)                                     | Running the platform |      12 |        60 |        36 |         1 |        25 |          0 |
| [`reporting`](#reporting)                                   | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`personalization`](#personalization)                       | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`merchandising`](#merchandising)                           | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`rules-engine`](#rules-engine)                             | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`rewards`](#rewards)                                       | Running a market     |      12 |        60 |        36 |         1 |        25 |          0 |
| [`fulfilment`](#fulfilment)                                 | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`returns-center`](#returns-center)                         | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`shipping-desk`](#shipping-desk)                           | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`cross-border`](#cross-border)                             | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`insurance`](#insurance)                                   | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`rentals`](#rentals)                                       | For everyone         |      12 |        60 |        36 |         1 |        25 |          0 |
| [`helpdesk`](#helpdesk)                                     | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`projects`](#projects)                                     | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`planning`](#planning)                                     | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`facilities`](#facilities)                                 | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`quality`](#quality)                                       | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`sustainability`](#sustainability)                         | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`treasury`](#treasury)                                     | Running the company  |      12 |        60 |        36 |         1 |        25 |          0 |
| [`field-service`](#field-service)                           | For everyone         |      12 |        60 |        36 |         1 |        25 |          0 |
| [`records`](#records)                                       | Running a market     |      12 |       214 |         5 |         1 |        22 |          8 |
| [Entities](connections.md#entities)                         |                      |         |           |           |       110 |       379 |        139 |
| [Sources](white-label.md#sources-where-the-data-comes-from) |                      |         |           |           |        17 |       172 |          0 |
| [Core](core.md)                                             |                      |         |           |           |        41 |       130 |        211 |
| [Fields](components.md#fields)                              |                      |         |           |           |         1 |        37 |        216 |
| [Layouts](layouts.md)                                       |                      |         |           |           |         1 |        62 |        118 |
| [Interactions](layouts.md#interactions)                     |                      |         |           |           |         1 |        18 |          0 |
| Design system                                               |                      |         |           |           |         1 |        94 |        132 |
| Toolkit                                                     |                      |         |           |           |         1 |        14 |          0 |
| Shell                                                       |                      |         |           |           |         1 |        11 |         13 |
| Server                                                      |                      |         |           |           |         1 |        36 |          0 |
| **Total**                                                   |                      | **854** | **3,070** | **1,771** |   **311** | **3,560** |  **2,025** |

| Type           | Parts | Holds                                                          |
| -------------- | ----: | -------------------------------------------------------------- |
| `feature`      |   211 | A page opened by a route, or a few that always change together |
| `widget`       |   430 | A self-contained piece that a layout can place on any page     |
| `ui`           |   392 | Presentational components                                      |
| `data-access`  |   979 | State and API calls                                            |
| `testing`      |   195 | Fakes and sample data for the tests of other parts             |
| `shell`        |   830 | A domain's routes, and how the app gives them an address       |
| `registration` |    76 | The names of what an area has, and where to load it            |
| `util`         |   234 | Types and plain functions                                      |
| `server`       |   206 | Runs on the server only                                        |
| `contract`     |     7 | What the app needs from a source, as an interface              |

<!-- /size -->

## Areas

<!-- areas -->

### Discovery

Find something worth looking at. The landing page is `/`. There is no separate "home": it is the first step of discovery, and its layout comes from the market.

| Domain            | What it is for                                      | Pages                           | Widgets                                                                                                       |
| ----------------- | --------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `landing`         | What people see first in a market.                  | landing                         | trust strip, market highlights, newsletter signup                                                             |
| `categories`      | The way a market sorts what it has.                 | category index, category        | category menu, category grid, breadcrumbs                                                                     |
| `collections`     | Listings somebody put together with care.           | collection index, collection    | collection carousel, collection grid                                                                          |
| `recommendations` | What might suit somebody, from what they looked at. | picked for you                  | similar listings, recently viewed, because you looked, picked for you, bought together, picked for your group |
| `guides`          | Advice that helps people choose.                    | guide index, guide, guide topic | guide teaser, related guides, guide finder, guide article, guide comments, guide tags                         |
| `saved`           | What somebody wants to find again.                  | favourites, saved sellers       | favourites strip                                                                                              |
| `compare`         | A few listings side by side.                        | compare                         | compare tray                                                                                                  |
| `deals`           | What costs less than it did.                        | deals                           | deal of the day, deal countdown                                                                               |
| `trends`          | What people look for right now.                     | trends                          | trending now, price index                                                                                     |
| `events`          | What happens where people meet.                     | event calendar, event           | upcoming events                                                                                               |

### Search

Look for something specific, in whichever way suits. Every way of searching ends in the same results. `wanted` turns search around: buyers post what they want and sellers answer.

| Domain           | What it is for                             | Pages                                   | Widgets                                                                                                                                        |
| ---------------- | ------------------------------------------ | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `results`        | What was found.                            | results                                 | result list, result map, result gallery, sort menu, result grid, result calendar, result comparison, grouped results, no results, search trail |
| `query`          | What somebody asks for.                    | advanced search                         | search bar, suggestions, recent searches, spelling correction                                                                                  |
| `filters`        | How a search gets narrower.                | all filters                             | filter panel, active filters, quick filters, price histogram                                                                                   |
| `map-search`     | Searching by place.                        | search on a map                         | draw an area, nearby listings, location picker                                                                                                 |
| `photo-search`   | Searching with a picture.                  | search by photo                         | photo search button                                                                                                                            |
| `voice-search`   | Searching by talking.                      |                                         | voice search button                                                                                                                            |
| `chat-search`    | Searching in a conversation.               | describe what you want                  | search chat                                                                                                                                    |
| `guided-search`  | A few questions instead of a search field. | help me choose                          | finder teaser                                                                                                                                  |
| `number-search`  | Finding one thing by its number.           | look up by number                       | number field                                                                                                                                   |
| `saved-searches` | Searches that go on by themselves.         | saved searches                          | save this search, new matches                                                                                                                  |
| `wanted`         | What people are looking for themselves.    | wanted ads, wanted ad, post a wanted ad | wanted card                                                                                                                                    |

### Listing

Decide whether this is the one. The frame around whatever is sold. What only some products need, such as a floor plan or a size table, comes from `product`.

| Domain         | What it is for                                     | Pages                            | Widgets                                                                                                                     |
| -------------- | -------------------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `details`      | One listing, with everything that helps to decide. | listing details, listing preview | gallery, key facts, description, specifications, documents, share menu, listing heading, price box, way back, quick actions |
| `history`      | What happened to a listing before today.           | listing history                  | ownership timeline, service records                                                                                         |
| `questions`    | What buyers ask before they buy.                   | all questions                    | questions and answers, ask a question                                                                                       |
| `reviews`      | What buyers say afterwards.                        | all reviews, write a review      | rating summary, review list, review photos                                                                                  |
| `sellers`      | Who is behind a listing.                           | seller profile, seller directory | seller card, more from this seller, seller badges                                                                           |
| `pricing`      | Whether a price is a good one.                     | price guide                      | price rating, price history, price alert                                                                                    |
| `viewings`     | Seeing it before buying it.                        | book a viewing, viewing          | viewing slots, viewing reminder                                                                                             |
| `media`        | Pictures, videos and all-round views.              | full-screen gallery              | video player, 360 view                                                                                                      |
| `condition`    | What shape it is in.                               | condition report                 | condition summary, inspection badge                                                                                         |
| `availability` | How many are left, and when it is free.            |                                  | stock level, availability calendar                                                                                          |
| `variants`     | The sizes, colours and versions of one thing.      |                                  | variant picker                                                                                                              |
| `location`     | Where it is.                                       | listing map                      | map, distance                                                                                                               |

### Purchase

Commit and pay. A market chooses how things are sold: at a fixed price, by offer, at auction or with a deposit. Its layout then places the matching widget.

| Domain          | What it is for                               | Pages                                             | Widgets                                           |
| --------------- | -------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| `bag`           | What somebody is about to buy.               | bag                                               | buy box, bag summary, bag button, saved for later |
| `offers`        | Agreeing on a price.                         | make an offer, offer, my offers                   | offer button, offer status                        |
| `auctions`      | Bidding until the time is up.                | auction, my bids                                  | bid box, countdown, bid history                   |
| `checkout`      | From a full bag to a paid order.             | checkout, pay an order, guest order, confirmation | order summary, express checkout                   |
| `payments`      | How somebody pays.                           | payment methods, add a payment method             | deposit, installment picker                       |
| `vouchers`      | Codes that make something cheaper.           | vouchers                                          | voucher field, voucher banner                     |
| `gift-cards`    | Money to give away.                          | buy a gift card, redeem a gift card               | gift card balance                                 |
| `reservations`  | Holding something for a while.               | reserve, my reservations                          | reserve button                                    |
| `subscriptions` | What comes again by itself.                  | subscriptions, subscription                       | subscribe and save                                |
| `escrow`        | Money that waits until both sides are happy. | escrow status                                     | escrow explainer                                  |
| `contracts`     | What both sides put in writing.              | sales contract                                    | contract status                                   |
| `taxes`         | What the state gets.                         |                                                   | tax estimate, import duties                       |

### Orders

Everything after paying.

| Domain          | What it is for                           | Pages                                     | Widgets                           |
| --------------- | ---------------------------------------- | ----------------------------------------- | --------------------------------- |
| `overview`      | Everything somebody bought, at a glance. | my purchases                              | waiting for you, spending summary |
| `protection`    | What happens when something goes wrong.  | buyer protection                          | protection badge                  |
| `history`       | What somebody ordered so far.            | orders, order, buy again                  | latest order                      |
| `delivery`      | Where a parcel is.                       | track delivery, delivery preferences      | delivery estimate, pickup points  |
| `returns`       | Sending something back.                  | start a return, return label              | return eligibility                |
| `refunds`       | Getting money back.                      | refunds, refund                           | refund status                     |
| `claims`        | When buyer and seller can't agree.       | claims, open a claim, claim               | claim status                      |
| `cancellations` | Stopping an order in time.               | cancel an order                           | cancel button                     |
| `invoices`      | What belongs in the books.               | invoices, invoice                         |                                   |
| `handover`      | Handing over something large in person.  | handover checklist, transfer of ownership | handover status                   |
| `warranties`    | What is still covered.                   | warranties                                | warranty status                   |

### Selling

Run a business on the marketplace.

| Domain             | What it is for                 | Pages                                                     | Widgets                         |
| ------------------ | ------------------------------ | --------------------------------------------------------- | ------------------------------- |
| `overview`         | A seller's day.                | seller home                                               | sales today, to-do list         |
| `onboarding`       | Becoming a seller.             | start selling, business details                           | setup checklist                 |
| `editor`           | Writing listings.              | create a listing, edit a listing, drafts, import listings | listing quality, photo tips     |
| `inventory`        | What a seller has.             | my listings, bulk edit, archived listings                 | stock alerts, expiring listings |
| `sales`            | What a seller sold.            | sales, sale                                               | open sales, sales chart         |
| `repricing`        | Prices that follow the market. | pricing rules, price suggestions                          | price suggestion                |
| `promotions`       | Selling more for less.         | promotions, create a promotion                            | promotion status                |
| `shopfront`        | What a shop looks like.        | edit shopfront                                            | shopfront status                |
| `reputation`       | What buyers think of a seller. | reputation, reviews received                              | reputation score                |
| `shipping`         | Getting things on their way.   | shipping profiles, shipping labels                        | labels to print                 |
| `returns-received` | What comes back to a seller.   | returns to handle, return decision                        | open returns                    |
| `offers-received`  | What buyers would pay.         | offers received, answer an offer                          | new offers                      |
| `team`             | Who works in a shop.           | team, team roles                                          |                                 |
| `plans`            | What selling costs.            | seller plans, change plan                                 | plan usage                      |

### Insights

Understand how visible you are and what sells. For one seller, about their own listings. `visibility` answers "how often am I seen, and where do I rank?". `search-terms` answers "what did people type?".

| Domain         | What it is for                      | Pages                                        | Widgets                                             |
| -------------- | ----------------------------------- | -------------------------------------------- | --------------------------------------------------- |
| `summary`      | How a seller is doing, in one page. | insights home                                | performance score, what changed                     |
| `visibility`   | How often listings are seen.        | visibility, listing visibility               | impressions chart, search position, visibility tips |
| `search-terms` | What people typed before they came. | search terms                                 | top search terms, missed searches                   |
| `traffic`      | Who comes by.                       | traffic, traffic sources                     | views chart                                         |
| `engagement`   | What people do on a listing.        | engagement                                   | favourites trend                                    |
| `conversion`   | How many visitors buy.              | sales funnel, drop-off                       | conversion chart                                    |
| `revenue`      | What comes in.                      | revenue, revenue by listing                  | revenue chart, best sellers                         |
| `customers`    | Who buys.                           | customers                                    | buyer map                                           |
| `benchmarks`   | How a seller compares.              | compare with similar sellers, price position | benchmark card                                      |
| `ad-impact`    | What ads bring.                     | ad impact                                    | ad contribution                                     |
| `forecasts`    | What people will want next.         | demand forecast                              | demand chart                                        |
| `alerts`       | Being told when a number moves.     | insight alerts, create an alert              | latest insight alerts                               |
| `exports`      | Numbers to take away.               | exports, scheduled exports                   |                                                     |

### Earnings

Get paid and stay in the books.

| Domain          | What it is for                      | Pages                             | Widgets      |
| --------------- | ----------------------------------- | --------------------------------- | ------------ |
| `balance`       | What a seller has in their account. | balance, transactions             | balance card |
| `payouts`       | Money on its way to the bank.       | payouts, payout, payout account   | next payout  |
| `fees`          | What selling here costs.            | fees, fee calculator              | fee estimate |
| `statements`    | What the bookkeeper needs.          | statements, statement             |              |
| `tax-reports`   | What the tax office needs.          | tax reports, tax details          |              |
| `seller-credit` | Money before the sale.              | seller credit, credit application | credit offer |

### Advertising

Pay to be seen.

| Domain      | What it is for             | Pages                                        | Widgets                               |
| ----------- | -------------------------- | -------------------------------------------- | ------------------------------------- |
| `campaigns` | Being seen for money.      | ad campaigns, ad campaign, create a campaign | campaign status                       |
| `boosts`    | A push for one listing.    | boost a listing                              | sponsored listings, sponsored sellers |
| `creatives` | What an ad looks like.     | creative editor                              | ad preview                            |
| `budgets`   | What ads may cost.         | budgets                                      | budget left                           |
| `reports`   | Whether ads were worth it. | ad report                                    | ad performance                        |

### Services

Finance, insure, inspect and move it.

| Domain        | What it is for                    | Pages                                            | Widgets                        |
| ------------- | --------------------------------- | ------------------------------------------------ | ------------------------------ |
| `overview`    | Everything around what you buy.   | my services, service offer                       | open service offers            |
| `finance`     | Paying over time.                 | finance calculator, finance application, my loan | monthly cost, affordable price |
| `insurance`   | Covering what somebody buys.      | insurance quote, my policy                       | insurance offer                |
| `inspections` | Having somebody look at it first. | book an inspection, inspection                   | inspection offer               |
| `transport`   | Getting something large home.     | transport quote, my transport                    | transport estimate             |
| `valuation`   | What something is worth.          | value my item                                    | valuation teaser               |
| `paperwork`   | Forms, offices and stamps.        | paperwork help, my paperwork                     | paperwork checklist            |
| `rentals`     | Borrowing for money.              | rental handover                                  | rental price                   |

### Account

Who you are and what you prefer. `access` is the sign-in page. The signed-in user is held by `core/session`, so that every area can read it.

| Domain          | What it is for                       | Pages                                                                                      | Widgets                            |
| --------------- | ------------------------------------ | ------------------------------------------------------------------------------------------ | ---------------------------------- |
| `access`        | Getting in.                          | sign in, register, reset password, sign in with a code, confirm identity, choose a company | sign in prompt                     |
| `profile`       | What others see about somebody.      | profile                                                                                    | profile completeness, account menu |
| `addresses`     | Where things go.                     | addresses                                                                                  | address picker                     |
| `security`      | Keeping an account safe.             | password, two-step sign-in, sessions                                                       | security check                     |
| `privacy`       | Who knows what.                      | data and consent, download my data, delete account                                         | consent banner                     |
| `preferences`   | How the market behaves for somebody. | notification settings, reading and display                                                 |                                    |
| `loyalty`       | Points for coming back.              | membership, rewards                                                                        | points balance, reward offer       |
| `verification`  | Showing that somebody is real.       | identity check, business check                                                             |                                    |
| `organizations` | Buying for a company.                | company account, company members, approvals                                                | company switcher                   |
| `referrals`     | Bringing friends.                    | invite friends                                                                             | referral banner                    |

### Communication

Talk to people and get help. `inbox` is the page that lists past notifications. Delivering them is the job of `core/notifications`.

| Domain          | What it is for                   | Pages                                       | Widgets                                        |
| --------------- | -------------------------------- | ------------------------------------------- | ---------------------------------------------- |
| `messages`      | Buyers and sellers talking.      | conversations, conversation, blocked people | contact seller, unread messages, quick replies |
| `inbox`         | What the market has to say.      | notifications                               | notification bell, latest notifications        |
| `announcements` | News for everyone.               | announcements                               | announcement bar                               |
| `help`          | Answers without waiting.         | help home, help topic, help article         | help search, suggested articles                |
| `cases`         | When somebody needs a person.    | contact us, my cases, case                  | case status                                    |
| `assistant`     | Quick answers by a machine.      | assistant                                   | chat button                                    |
| `abuse-reports` | Saying that something is wrong.  | report a listing, report a person           | report button                                  |
| `feedback`      | What people think of the market. | give feedback                               | feedback prompt                                |

### Community

Meet others with the same interest.

| Domain    | What it is for                        | Pages                          | Widgets        |
| --------- | ------------------------------------- | ------------------------------ | -------------- |
| `forums`  | Talking about what people like.       | forums, thread, start a thread | latest threads |
| `groups`  | People who share something.           | groups, group                  | group card     |
| `stories` | What people made of what they bought. | stories, story, write a story  | story strip    |
| `members` | The people of a market.               | member, member directory       | member card    |
| `experts` | People who really know.               | ask an expert, expert          | expert answer  |

### Blocks

Fill any page with ready-made sections.

| Domain            | What it is for | Pages | Widgets                                                                                            |
| ----------------- | -------------- | ----- | -------------------------------------------------------------------------------------------------- |
| `banners`         |                |       | image banner, promo tile, app download                                                             |
| `heroes`          |                |       | search hero, video hero, slider hero, product hero, editorial hero, event hero                     |
| `listings`        |                |       | listing carousel, listing grid                                                                     |
| `showcases`       |                |       | brand wall, lookbook, seller grid, video reel                                                      |
| `ads`             |                |       | display ad, native ad, interstitial, video ad, shoppable ad                                        |
| `media`           |                |       | image block, gallery block, video block, audio block                                               |
| `social-proof`    |                |       | testimonials, rating bar, activity ticker                                                          |
| `text`            |                |       | rich text, quote, questions and answers block, steps, text table, contents list, topics, checklist |
| `calls-to-action` |                |       | button row, contact card, download card                                                            |
| `questionnaires`  |                |       | survey, poll, enquiry                                                                              |
| `places`          |                |       | store locator, branch card                                                                         |
| `feeds`           |                |       | activity feed, social feed, live stream                                                            |
| `numbers`         |                |       | figure row, chart block, score                                                                     |
| `shopfronts`      |                |       | shop header, about the shop, shop policies, shop hours                                             |
| `notices`         |                |       | not found, maintenance, coming soon, age check, country choice, notice                             |

### Product

Show, check and choose what a kind of product needs.

| Domain          | What it is for                                  | Pages                                                 | Widgets                                                                                               |
| --------------- | ----------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `facts`         |                                                 |                                                       | fact table, share of a day, amount breakdown, headline number                                         |
| `labels`        |                                                 |                                                       | feature tags, ingredient list, suited for                                                             |
| `records`       |                                                 | full record                                           | dated log, entry table, family tree, programme                                                        |
| `scales`        |                                                 |                                                       | class label, wear meter, level, suitable range, profile                                               |
| `checklists`    |                                                 | my checklist                                          | what is included, requirements                                                                        |
| `compatibility` |                                                 | my things, add a thing                                | fits mine, space check, combination check, code lookup                                                |
| `sizes`         |                                                 | my sizes, find my size                                | size table, size converter, size finder, how it fits, compare with mine                               |
| `calculators`   |                                                 | cost calculator                                       | running costs, quantity needed, bulk price, return on investment, range by conditions, scaled amounts |
| `advice`        | Finding what suits somebody.                    | find what suits me, my result                         | needs quiz, match score                                                                               |
| `configurator`  | Putting something together from parts.          | build your own, my builds, shared build               | option picker, finish picker, part builder, set builder, personalisation                              |
| `plans`         | Choosing between plans.                         | compare plans                                         | plan comparison, licence picker, hire or buy                                                          |
| `bookings`      | Booking a time or a place.                      | book, my bookings, booking                            | time slots, stay calendar, timetable, group size                                                      |
| `requests`      | Asking for a price for something made to order. | ask for a quote, compare quotes, my requests, request | quote request, sample request, document request, made to order                                        |
| `drawings`      | Measurements and plans of a thing.              | drawing viewer                                        | marked drawing, dimensions, floor plan                                                                |
| `seating`       | Choosing where to sit.                          | choose your places                                    | seat map, view from the seat, price zones                                                             |
| `previews`      | Seeing something before it is there.            | try it in your room                                   | in your room, true to scale, try it on, before and after                                              |
| `samples`       | Looking and listening before buying.            | sample viewer                                         | sample pages, listening samples, close-up, example gallery                                            |
| `places`        | What is around a place.                         | place explorer                                        | what is nearby, route map, service area, where it comes from                                          |
| `measurements`  |                                                 |                                                       | measured curve, benchmark, what it saves                                                              |
| `proof`         | Showing that something is genuine.              | certificate, ask for a check                          | certificate card, approval marks, expert opinion, licence check                                       |
| `people`        | The people who make and keep things.            | person behind it                                      | person card, team list, qualifications                                                                |
| `seasons`       |                                                 |                                                       | month calendar, best period, due dates                                                                |
| `guidance`      | Help with doing it right.                       | step-by-step guide                                    | step guide, care advice, rules and conditions, warning                                                |
| `progress`      | How something that takes time is coming along.  | follow it                                             | goal progress, stage tracker, lead time                                                               |
| `sets`          | Things that belong together.                    | my collection                                         | goes well with, substitutes, missing from my set                                                      |

### Warehouse

Keep goods and get them out of the door.

| Domain           | What it is for                          | Pages                                          | Widgets          |
| ---------------- | --------------------------------------- | ---------------------------------------------- | ---------------- |
| `today`          | What the warehouse has to do today.     | warehouse today                                | warehouse load   |
| `receiving`      | Taking in what was ordered.             | expected deliveries, receive a delivery        | arrivals today   |
| `places`         | Where each thing lies.                  | storage places, storage place, warehouse plan  | free space       |
| `stock`          | How much there is of everything.        | stock, stock item, correct the stock           | running low      |
| `movements`      | Every time something changes its place. | stock movements, move goods                    |                  |
| `picking`        | Fetching what was ordered.              | pick lists, pick a list                        | waiting picks    |
| `packing`        | Putting goods into parcels.             | orders to pack, pack an order                  | packed today     |
| `dispatch`       | Handing parcels to whoever takes them.  | loading dock, hand over to a carrier           | next pickups     |
| `stocktaking`    | Counting what is really there.          | stock counts, count a place, count differences | last count       |
| `returned-goods` | Looking at what comes back.             | returned parcels, check a returned item        | returns to check |

### Fleet

Bring it to the customer with vehicles of your own.

| Domain              | What it is for                    | Pages                                               | Widgets               |
| ------------------- | --------------------------------- | --------------------------------------------------- | --------------------- |
| `today`             | Deliveries of the day.            | deliveries today                                    | drivers on the road   |
| `routes`            | Planning who drives where.        | routes, route, plan a route                         | late stops            |
| `my-tour`           | The round of whoever drives it.   | my tour, stop, proof of delivery                    | next stop             |
| `drivers`           | People who drive for you.         | drivers, driver                                     |                       |
| `vehicles`          | Your vans, trucks and bikes.      | vehicles, vehicle, add a vehicle                    | vehicles off the road |
| `maintenance`       | Keeping vehicles safe.            | maintenance plan, report a defect                   | next inspections      |
| `delivery-areas`    | Where you deliver yourself.       | delivery areas, delivery area, draw a delivery area |                       |
| `time-windows`      | When buyers can ask for delivery. | time windows, edit time windows                     | bookable times        |
| `failed-deliveries` | What did not reach anybody.       | failed deliveries, try again                        | failed today          |
| `costs`             | What delivering costs.            | cost per delivery                                   | delivery cost trend   |

### Stores

Sell across the counter.

| Domain            | What it is for                | Pages                                     | Widgets           |
| ----------------- | ----------------------------- | ----------------------------------------- | ----------------- |
| `today`           | The day in one store.         | store today                               | store sales       |
| `directory`       | Your stores.                  | stores, store, edit a store               | store status      |
| `counter`         | Selling face to face.         | counter, take a payment, receipt          | last receipts     |
| `tills`           | The cash drawers.             | tills, till, close the till               | cash difference   |
| `pickup-desk`     | Orders waiting to be fetched. | orders to pick up, hand over an order     | waiting pickups   |
| `counter-returns` | Returns brought to the store. | returns at the counter, take back an item |                   |
| `store-stock`     | What a store has on hand.     | stock in this store, ask another store    | stock in stores   |
| `appointments`    | Visits people arranged.       | store appointments, store appointment     | next appointments |
| `price-tags`      | Labels on the shelves.        | price tags, print price tags              |                   |
| `comparison`      | Which stores do well.         | stores compared                           | best stores       |

### Purchasing

Buy what gets sold.

| Domain             | What it is for                          | Pages                                                 | Widgets                  |
| ------------------ | --------------------------------------- | ----------------------------------------------------- | ------------------------ |
| `today`            | What buyers have to do today.           | purchasing today                                      | open purchase orders     |
| `suppliers`        | Who you buy from.                       | suppliers, supplier, add a supplier                   | supplier card            |
| `supplier-prices`  | What suppliers ask.                     | supplier prices, compare suppliers                    | price changes            |
| `purchase-orders`  | What has been ordered.                  | purchase orders, purchase order, order goods          | late deliveries          |
| `reordering`       | Ordering before the shelf is empty.     | what to reorder, reorder rules                        | reorder suggestions      |
| `approvals`        | Orders that need a second pair of eyes. | purchases to approve, approve a purchase              | purchases to approve     |
| `supplier-bills`   | What suppliers charge.                  | supplier bills, check a supplier bill                 | bills to check           |
| `complaints`       | When a supplier lets you down.          | complaints to suppliers, complaint, file a complaint  |                          |
| `agreements`       | Contracts with suppliers.               | supply agreements, supply agreement, add an agreement | agreements that end soon |
| `supplier-quality` | How good suppliers are.                 | supplier quality                                      | supplier score           |

### Product-data

Say the right thing about every product.

| Domain            | What it is for                    | Pages                                        | Widgets                  |
| ----------------- | --------------------------------- | -------------------------------------------- | ------------------------ |
| `today`           | What product data needs today.    | product data today                           | completeness of products |
| `items`           | The catalogue.                    | items, item, edit an item                    | recently changed items   |
| `missing-details` | Items that are not finished.      | missing details, fill in details             | missing details          |
| `translations`    | Items in other languages.         | items to translate, translate an item        | translation progress     |
| `pictures`        | Pictures of items.                | item pictures, assign pictures               | items without pictures   |
| `item-groups`     | Items that belong together.       | item groups, item group, build an item group |                          |
| `related-items`   | What goes with what.              | related items, relate items                  |                          |
| `approvals`       | A second look before it goes out. | items to approve, approve an item            | items to approve         |
| `duplicates`      | The same thing twice.             | possible duplicates, merge items             |                          |
| `outlets`         | Where product data goes.          | where items appear, outlet rules             | outlet errors            |

### Customers

Know customers and look after them.

| Domain         | What it is for                    | Pages                                   | Widgets             |
| -------------- | --------------------------------- | --------------------------------------- | ------------------- |
| `today`        | What to do for customers today.   | customers today                         | new customers       |
| `timelines`    | Every contact with a customer.    | customers, customer timeline            | customer summary    |
| `segments`     | Groups of customers.              | segments, segment, build a segment      | segment size        |
| `follow-ups`   | Promises to get back to somebody. | follow-ups, plan a follow-up            | follow-ups due      |
| `calls`        | Phoning customers.                | call list, log a call                   |                     |
| `win-back`     | Customers who stopped coming.     | customers at risk, win a customer back  | customers at risk   |
| `key-accounts` | Your biggest customers.           | key accounts, key account, account plan | key account health  |
| `goodwill`     | Making up for what went wrong.    | goodwill, offer goodwill                | goodwill this month |
| `portfolios`   | Who looks after whom.             | my customers, hand over customers       |                     |
| `letters`      | Letters to customers.             | letters, letter, write a letter         |                     |

### Finance

Know what is owed, paid and left.

| Domain          | What it is for                                 | Pages                               | Widgets            |
| --------------- | ---------------------------------------------- | ----------------------------------- | ------------------ |
| `today`         | The money of the company at a glance.          | finance today                       | cash position      |
| `ledger`        | Every entry in the books.                      | ledger, ledger entry, book an entry | latest entries     |
| `accounts`      | The accounts money is booked on.               | ledger accounts, ledger account     | account balance    |
| `bank-matching` | Saying which payment belongs to which invoice. | bank transactions, match a payment  | unmatched payments |
| `receivables`   | Money others still owe.                        | open invoices, open invoice         | overdue invoices   |
| `reminders`     | Asking kindly for money that is late.          | payment reminders, send reminders   | reminders to send  |
| `payables`      | What the company owes.                         | bills to pay, pay bills             | bills due          |
| `month-end`     | Closing the books of a month.                  | closing checklist, close the month  | closing progress   |
| `tax-returns`   | What goes to the tax office.                   | tax returns, tax return             | next tax return    |
| `budgets`       | How much may be spent, and how much is gone.   | budgets, budget, plan a budget      | budget used        |

### Business

Buy for a company.

| Domain          | What it is for                         | Pages                                                     | Widgets              |
| --------------- | -------------------------------------- | --------------------------------------------------------- | -------------------- |
| `today`         | Buying for a company, at a glance.     | company purchasing                                        | company spending     |
| `requisitions`  | Asking to buy something.               | purchase requests, purchase request, ask to buy something | my purchase requests |
| `approvals`     | Saying yes or no to purchases.         | requests to approve, approval rules                       | requests to approve  |
| `team-budgets`  | What each team may spend.              | team budgets, team budget, set a team budget              | budget left          |
| `order-lists`   | Things a company buys again and again. | order lists, order list, edit an order list               | reorder in one step  |
| `quick-order`   | Ordering by article number.            | quick order                                               | quick order          |
| `agreed-prices` | Prices agreed for your company.        | agreed prices                                             | your price           |
| `cost-centers`  | Where costs belong.                    | cost centers, edit a cost center                          |                      |
| `spending`      | Where the money of a company goes.     | spending report                                           | spending by team     |

### Compliance

Keep the rules, and be able to prove it.

| Domain             | What it is for                                         | Pages                                                 | Widgets              |
| ------------------ | ------------------------------------------------------ | ----------------------------------------------------- | -------------------- |
| `today`            | The duties of today.                                   | compliance today                                      | open duties          |
| `recalls`          | Taking unsafe things back.                             | recalls, recall, start a recall                       | recall notice        |
| `privacy-requests` | People asking about their data.                        | privacy requests, privacy request                     | privacy requests due |
| `records`          | What has to be kept.                                   | records, record, keep a record                        |                      |
| `retention`        | How long things are kept.                              | retention rules, edit a retention rule                | records to delete    |
| `product-safety`   | Things that must be safe to sell.                      | safety checks, check an item                          | missing certificates |
| `name-checks`      | Comparing names with lists of people we may not serve. | name checks, name check                               | hits to check        |
| `data-incidents`   | When data went somewhere it should not.                | data incidents, data incident, report a data incident |                      |
| `policies`         | Rules everybody should know.                           | policies, policy, confirm a policy                    | policies to confirm  |
| `audits`           | Being checked, and being ready for it.                 | audits, audit, prepare an audit                       | next audit           |

### Staff

Plan the work and look after the team.

| Domain       | What it is for                  | Pages                               | Widgets             |
| ------------ | ------------------------------- | ----------------------------------- | ------------------- |
| `today`      | Your day at work.               | my work day                         | my next shift       |
| `shifts`     | Who works when.                 | shift plan, shift, plan a shift     | open shifts         |
| `swaps`      | Trading shifts with each other. | shifts to swap, offer a shift       |                     |
| `time-clock` | The hours somebody worked.      | my hours, correct my hours          | clock in            |
| `absences`   | Days somebody is away.          | absences, absence, ask for time off | days off left       |
| `training`   | Courses people take.            | courses, course                     | training due        |
| `tasks`      | Things somebody has to do.      | my tasks, task, hand out a task     | my tasks            |
| `handbook`   | How we work.                    | handbook, handbook page             |                     |
| `colleagues` | The people you work with.       | colleagues, colleague               | who is here         |
| `first-days` | Starting well in a new job.     | first days, first days plan         | first days progress |

### Repairs

Fix it, grade it and sell it again.

| Domain         | What it is for                           | Pages                                     | Widgets              |
| -------------- | ---------------------------------------- | ----------------------------------------- | -------------------- |
| `today`        | The workshop today.                      | workshop today                            | workshop load        |
| `intake`       | Taking things in.                        | items taken in, take in an item           | waiting items        |
| `grading`      | Saying how good a used thing is.         | items to grade, grade an item             | grades this month    |
| `jobs`         | Repairs from start to end.               | repairs, repair, work on a repair         | repair status        |
| `estimates`    | Saying the price before the work.        | repair estimates, estimate a repair       | estimates to approve |
| `spare-parts`  | Parts for the workshop.                  | spare parts, order a spare part           | missing parts        |
| `final-checks` | The last look before it goes back.       | items to check, final check               |                      |
| `resale`       | Selling what was repaired or taken back. | ready to sell, put it up for sale         | resale value         |
| `trade-in`     | Giving back the old one for credit.      | trade in an item, my trade-ins            | trade-in value       |
| `recycling`    | What can’t be repaired.                  | items to recycle, hand over for recycling |                      |

### Saleroom

Run auctions in a room and online.

| Domain          | What it is for                          | Pages                                            | Widgets                |
| --------------- | --------------------------------------- | ------------------------------------------------ | ---------------------- |
| `today`         | The saleroom today.                     | saleroom today                                   | next sale              |
| `sales`         | Sales by auction.                       | auction sales, auction sale, plan a sale         | sale countdown         |
| `consignments`  | Things people bring to be sold.         | consignments, consignment, take in a consignment | consignments to answer |
| `lots`          | What goes under the hammer.             | lots, lot, describe a lot                        | lots without pictures  |
| `catalogs`      | The catalog of each sale, for everyone. | sale catalogs, sale catalog                      | catalog preview        |
| `bidders`       | Who may bid.                            | bidders, bidder, register to bid                 | bidders to approve     |
| `live`          | The sale while it runs.                 | live saleroom, auctioneer desk                   | live sale              |
| `absentee-bids` | Bids left in advance.                   | absentee bids, leave a bid                       |                        |
| `settlement`    | After the hammer.                       | sale results, settle a lot                       | sale total             |
| `unsold`        | What did not sell.                      | unsold lots, offer after the sale                |                        |

### Content

Create, translate and publish what people read and see.

| Domain             | What it is for                                           | Pages                                                  | Widgets             |
| ------------------ | -------------------------------------------------------- | ------------------------------------------------------ | ------------------- |
| `home`             | Where the people who write and publish start their day.  | content home                                           | waiting for me      |
| `articles`         |                                                          | articles, article editor, compare versions             |                     |
| `page-builder`     |                                                          | content pages, page builder, page preview              |                     |
| `pages`            |                                                          | page                                                   |                     |
| `emails`           | The messages the market sends by email.                  | email templates, email editor, test an email           |                     |
| `forms`            | Questions people fill in, and what they answered.        | forms, form builder, form answers                      | form answers today  |
| `surveys`          | Asking people what they think.                           | surveys, survey builder, survey results                |                     |
| `media`            |                                                          | media, media details, picture editor, video trimmer    | media picker        |
| `social-posts`     | What the market says on social networks.                 | social posts, write a social post                      | next posts          |
| `calendar`         | When what gets published.                                | content calendar                                       | published this week |
| `approvals`        | Nothing goes out without a second pair of eyes.          | content to approve, review content                     | content to approve  |
| `translation-desk` | The same text in every language of the market.           | content to translate, translate side by side, glossary |                     |
| `search-engines`   | How the market is found from outside.                    | search engine check, page titles, redirects            | search engine score |
| `content-types`    | What kinds of content there are, and what each asks for. | content types, content type editor                     |                     |
| `print`            | Catalogues, flyers and labels for paper.                 | print layouts, print editor                            |                     |

### Marketing

Win customers and bring them back.

| Domain              | What it is for                                               | Pages                                                | Widgets                                        |
| ------------------- | ------------------------------------------------------------ | ---------------------------------------------------- | ---------------------------------------------- |
| `plan`              | The year of the marketing team, in time and in money.        | marketing calendar, marketing budget                 | running campaigns                              |
| `campaigns`         | Messages with a goal, a budget and an end.                   | campaigns, campaign, campaign planner                | campaign result                                |
| `landing-pages`     | Pages that a campaign leads to.                              | landing pages, landing page, landing page editor     |                                                |
| `newsletters`       | Letters to the people who asked for them.                    | newsletters, newsletter, write a newsletter          | newsletter result                              |
| `customer-journeys` | Messages that follow what somebody does.                     | customer journeys, journey canvas, journey result    |                                                |
| `coupons`           | Codes that take something off the price.                     | coupon codes, coupon, create coupons                 | coupons used                                   |
| `contests`          | Draws and competitions.                                      | contests, contest, set up a contest, take part       | running contest                                |
| `launches`          | Bringing something new into the market.                      | product launches, launch room, plan a launch         | launch countdown                               |
| `partners`          | People and companies who bring buyers.                       | partner program, partners, partner, become a partner | partner link                                   |
| `creators`          | People who make pictures and videos about what is sold here. | creators, creator, creator brief                     |                                                |
| `recommendations`   | Which listings are suggested to whom.                        | recommendation rules, recommendation editor          |                                                |
| `spin-and-win`      | Little games that hand out offers.                           | games, game editor                                   | wheel of offers, scratch card, advent calendar |
| `price-comparison`  | Sending listings to price comparison sites.                  | product feeds, feed editor, feed errors              | feed health                                    |
| `brand-kit`         | Logos, colours and pictures everyone should use.             | brand kit, brand guidelines                          |                                                |

### Company-site

Tell the world who the company is.

| Domain              | What it is for                                     | Pages                                                   | Widgets                                                                                              |
| ------------------- | -------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `home`              |                                                    | company home                                            | opening, what we do, company in numbers, ways on                                                     |
| `about`             |                                                    | about us, our history, leadership                       | principles, where the money goes, milestones, leadership team, who decides what                      |
| `press`             |                                                    | press room, press release, press pictures               | latest press releases, press releases, press release text, press pictures, press contact             |
| `careers`           |                                                    | open jobs, job, apply, life at the company              | open jobs, job description, application form, how we hire, what you get, a week here, jobs like this |
| `applications`      |                                                    | applicants, applicant, hiring board, vacancies, vacancy | new applicants                                                                                       |
| `investors`         | What owners of the company need to know.           | investors, financial reports, share price               | share price                                                                                          |
| `responsibility`    | What the company does about its mark on the world. | responsibility, footprint calculator                    | climate progress                                                                                     |
| `product-tour`      | Showing what the market can do.                    | product tour, features, feature                         | feature finder                                                                                       |
| `pricing`           |                                                    | pricing                                                 | plans                                                                                                |
| `customers-stories` | What others did with the market.                   | customer stories, customer story                        | story of the week                                                                                    |
| `partners`          | Companies that help you sell.                      | find a partner, partner profile                         |                                                                                                      |
| `trust`             | How data and money are protected.                  | trust center, security questions                        | service status now                                                                                   |
| `locations`         | Where to find the company.                         | offices, office                                         |                                                                                                      |
| `contact`           |                                                    | contact, talk to sales, book a demo                     | ways to reach us, talk to sales, book a demo                                                         |

### Developers

Build on top of the platform.

| Domain                 | What it is for                              | Pages                                        | Widgets         |
| ---------------------- | ------------------------------------------- | -------------------------------------------- | --------------- |
| `home`                 | Where people who build on the market start. | developer home                               | requests today  |
| `docs`                 | How to build on the market.                 | developer guides, developer guide, changelog |                 |
| `api-explorer`         | Trying a request before writing any code.   | api explorer, endpoint                       | try a request   |
| `api-keys`             | The keys that let programs in.              | api keys, create an api key                  |                 |
| `webhooks`             | Telling other programs what happened.       | webhooks, webhook, add a webhook             | failed webhooks |
| `request-log`          | What programs asked for, and what they got. | request log, request details                 | error rate      |
| `my-apps`              | Apps you built.                             | my apps, app details, submit an app          |                 |
| `app-store`            | Apps others built, to add to your account.  | app store, app page, install an app          | featured apps   |
| `installed-apps`       | Apps that work in your account.             | installed apps, app settings                 | app updates     |
| `app-review`           | Looking at apps before anybody gets them.   | apps to review, app review                   |                 |
| `sandbox`              | A place to try things that breaks nothing.  | sandbox, test data                           |                 |
| `widgets-for-websites` | Showing what you sell on your own website.  | website widgets, website widget builder      |                 |

### Automation

Let routine work happen by itself.

| Domain            | What it is for                           | Pages                                                  | Widgets          |
| ----------------- | ---------------------------------------- | ------------------------------------------------------ | ---------------- |
| `home`            | What runs on its own, and what it saves. | automation home                                        | time saved       |
| `workflows`       |                                          | workflows, workflow editor, workflow versions          |                  |
| `templates`       | Workflows ready to copy.                 | workflow templates, workflow template                  |                  |
| `runs`            |                                          | runs, run                                              | failed runs      |
| `approvals`       | Who has to say yes.                      | approval chains, approval chain editor, my approvals   | my approvals     |
| `schedules`       | Things that run at a time.               | schedules, schedule editor                             | next runs        |
| `decision-tables` | Rules as rows, that anybody can read.    | decision tables, decision table editor                 |                  |
| `connectors`      | Other systems that workflows can use.    | connectors, connector, connect an account              | connector health |
| `data-flows`      | Moving data from one place to another.   | data flows, data flow editor                           |                  |
| `robots`          | Assistants that answer and sort for you. | assistants at work, assistant setup, try the assistant |                  |

### Learning

Teach sellers, staff and customers.

| Domain          | What it is for                                 | Pages                                            | Widgets             |
| --------------- | ---------------------------------------------- | ------------------------------------------------ | ------------------- |
| `home`          | Learning to sell, buy and run a business here. | learning home                                    | continue learning   |
| `catalog`       | Every course there is.                         | all courses, course page                         | course tip          |
| `lessons`       | One lesson at a time.                          | lesson                                           |                     |
| `exercises`     | Trying what you just learned.                  | exercise, exercise result                        | question of the day |
| `exams`         | Showing you know it.                           | exam, exam result                                |                     |
| `certificates`  | Proof of what you finished.                    | my certificates, certificate check               |                     |
| `paths`         | Courses in a good order.                       | learning paths, learning path                    | path progress       |
| `webinars`      | Learning together, live.                       | webinars, webinar, webinar room                  | next webinar        |
| `course-editor` | Writing courses for others.                    | course editor, lesson editor, question editor    |                     |
| `groups`        | Who in a team has learned what.                | learning groups, learning group, assign a course | overdue courses     |

### Documents

Write, sign and keep contracts and papers.

| Domain        | What it is for                                         | Pages                                                   | Widgets                 |
| ------------- | ------------------------------------------------------ | ------------------------------------------------------- | ----------------------- |
| `home`        | Papers that matter, and what waits for you.            | documents home                                          | papers to sign          |
| `library`     | Every paper in one place.                              | documents, document viewer, compare documents           |                         |
| `contracts`   | Agreements with others.                                | contracts, contract, contract editor                    | contracts that end soon |
| `clauses`     | Wordings that were checked once and can be used again. | clauses, clause editor                                  |                         |
| `templates`   | Papers to fill in.                                     | document templates, template editor, fill in a template |                         |
| `signing`     | Getting signatures.                                    | sign, signing order, signing status                     | waiting for signature   |
| `negotiation` | Agreeing on the wording together.                      | negotiation, suggest a change                           |                         |
| `data-rooms`  | Sharing many papers with a few people, carefully.      | data rooms, data room, set up a data room               |                         |
| `scanning`    | Turning paper into files.                              | scan papers, sort papers                                |                         |
| `labels`      | Sticking a name on boxes and folders.                  | label layouts, label designer                           |                         |

### Live

Sell and entertain in live shows.

| Domain         | What it is for                         | Pages                              | Widgets      |
| -------------- | -------------------------------------- | ---------------------------------- | ------------ |
| `home`         | Selling live, with everybody watching. | live now                           | live now     |
| `shows`        | The programme of live shows.           | shows, show                        | next show    |
| `room`         | Where a show is watched.               | watch a show                       |              |
| `replays`      | Shows you missed.                      | replays, replay                    | best moments |
| `planning`     | Preparing a show.                      | my shows, plan a show, show script |              |
| `control-room` | Running a show while it is on.         | control room, camera check         |              |
| `audience`     | What viewers want to know.             | audience questions, audience vote  | live vote    |
| `moderation`   | Keeping the chat friendly.             | show moderation                    |              |
| `results`      | How shows sell.                        | show results                       | show sales   |
| `hosts`        | The people who present.                | hosts, host, become a host         |              |

### Venues

Plan events, sell places and let people in.

| Domain        | What it is for                                         | Pages                                                 | Widgets       |
| ------------- | ------------------------------------------------------ | ----------------------------------------------------- | ------------- |
| `home`        | What happens today, and what still needs somebody.     | events today                                          | tickets sold  |
| `events`      | Events from the first idea to the last guest.          | events, event page, plan an event                     |               |
| `halls`       | Where people sit and stand.                            | halls, hall, seating plan editor                      |               |
| `price-plans` | What each place costs.                                 | price plans, price plan editor                        | places left   |
| `holds`       | Places nobody can buy yet.                             | held places, hold places                              |               |
| `guest-lists` | People who come without paying.                        | guest list, invite guests                             |               |
| `box-office`  | Selling where people stand in front of you.            | box office, sell at the door                          |               |
| `entry`       | Letting people in, each ticket once.                   | ticket check, entry gates                             | people inside |
| `programs`    | What happens when, and on which stage.                 | program, program editor                               | program today |
| `speakers`    | Who is on stage.                                       | speakers, speaker, call for talks                     |               |
| `crew`        | Who works at an event.                                 | crew plan, crew briefing                              |               |
| `exhibitors`  | Companies with a stand.                                | exhibitors, exhibitor, stand planner                  |               |
| `seasons`     | One ticket for many evenings.                          | season tickets, season ticket, set up a season ticket |               |
| `resale`      | Tickets from one visitor to the next, at a fair price. | tickets for resale, offer my ticket                   |               |

### Studio

Configure the markets. A client uses this to make a new market, change its layouts and theme, and define what it sells. It is lazy-loaded, so buyers never download it.

| Domain               | What it is for                                | Pages                                                                            | Widgets                                                         |
| -------------------- | --------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `markets`            | The markets of a client.                      | markets, market settings, create a market                                        | market switcher                                                 |
| `themes`             | Colours, corners and letters.                 | theme editor, theme gallery, style guide                                         | theme preview                                                   |
| `layouts`            | What goes where on a page.                    | pages, layout editor, choose a frame, choose a page template                     | layout preview, screen size preview                             |
| `widget-library`     | The parts of a page.                          | widgets, widget options                                                          | widget picker                                                   |
| `catalog`            | What can be sold, and what is asked about it. | listing types, listing type, listing page, attributes, categories, things, thing | kind preview, listing page preview, thing preview, catalog gaps |
| `navigation`         | The menus of a market.                        | menus, menu editor                                                               |                                                                 |
| `texts`              | Every word of the interface.                  | texts, translations                                                              | missing translations                                            |
| `broadcasts`         | Messages to many.                             | broadcasts, create a broadcast                                                   | broadcast status                                                |
| `notification-rules` | Which event tells whom.                       | notification rules, rule editor                                                  |                                                                 |
| `audience-rules`     | Groups of people.                             | audience rules, audience rule                                                    |                                                                 |
| `experiments`        | Trying two versions.                          | experiments, experiment, feature flags                                           | experiment result                                               |
| `selling-rules`      | How things are sold.                          | ways to sell, fees and limits, sale steps, checkout steps                        | kinds and ways, fee calculator, checkout preview                |
| `search-tuning`      | What comes first.                             | ranking, synonyms                                                                | ranking preview                                                 |
| `publishing`         | From draft to live.                           | changes, publish, versions                                                       | unpublished changes                                             |
| `sources`            | Where a market gets its things from.          | connected sources, connect a source, source choice, field matching               | source health                                                   |
| `imports`            | Bringing things over.                         | import runs, import run                                                          | import status                                                   |
| `modules`            | What a market has.                            | modules, module settings                                                         | module status                                                   |
| `legal`              | What the law wants.                           | terms by country, required notices                                               |                                                                 |
| `web-addresses`      | Where a market lives.                         | web addresses                                                                    |                                                                 |
| `presets`            | Whole looks to start from.                    | presets, preset editor                                                           | preset preview                                                  |
| `interactions`       | How a market reacts.                          | interaction settings                                                             | interaction preview                                             |

### Analytics

Understand how the whole market is doing. For whoever runs a market, about all of it. `widget-performance` shows which widgets and layouts work, which feeds back into the studio.

| Domain               | What it is for                         | Pages                                    | Widgets                    |
| -------------------- | -------------------------------------- | ---------------------------------------- | -------------------------- |
| `health`             | Whether a market is well.              | market health                            | metric tile, live activity |
| `sales`              | What is sold on a market.              | market sales                             | market sales chart         |
| `acquisition`        | Where people come from.                | acquisition, acquisition channel         | channel chart              |
| `funnels`            | Step by step to a sale.                | funnels, funnel                          | funnel chart               |
| `search-quality`     | Whether people find things.            | search quality, searches without results | zero-result rate           |
| `supply`             | Whether there is enough of everything. | supply and demand                        | supply gauge               |
| `cohorts`            | Who stays.                             | cohorts                                  | retention grid             |
| `seller-performance` | How sellers are doing.                 | seller performance                       | top sellers                |
| `widget-performance` | What each part of a page brings.       | widget performance                       | widget score               |
| `service-quality`    | How well people are looked after.      | quality of service                       | complaint rate             |
| `dashboards`         | Numbers on one page.                   | dashboards, dashboard, dashboard editor  | dashboard card             |

### Operations

Keep the markets safe and running.

| Domain               | What it is for                        | Pages                                    | Widgets               |
| -------------------- | ------------------------------------- | ---------------------------------------- | --------------------- |
| `personalisation`    |                                       | groups, group, person settings           |                       |
| `moderation`         | Looking at listings before others do. | review queue, house rules                | queue size            |
| `reported`           | What people told us.                  | reports, report                          |                       |
| `disputes`           | Deciding between two people.          | disputes, dispute, dispute rules         | open disputes         |
| `fraud`              | Stopping what isn't honest.           | fraud alerts, fraud case, fraud rules    | risk score            |
| `support-desk`       | Helping people.                       | case queue, case, reply templates        | open cases            |
| `people`             | Everyone with an account.             | people, person                           | person summary        |
| `roles`              | Who on the team may do what.          | roles, role                              |                       |
| `support-access`     | Seeing what a person sees.            | request access to an account, access log | support access banner |
| `seller-admin`       | Looking after sellers.                | sellers, seller review                   |                       |
| `order-admin`        | Looking into orders.                  | order lookup, order record               |                       |
| `payment-admin`      | Looking into payments.                | payment lookup                           |                       |
| `verification-queue` | Checking who people are.              | identity queue, identity review          |                       |
| `audit`              | Who did what.                         | audit log                                |                       |
| `system`             | Whether everything runs.              | service status, background jobs          | health light          |

### Platform

Run the white label itself: clients, packages and releases. For the company that runs the white label, above its clients. Everything else in the app belongs to one client.

| Domain           | What it is for                    | Pages                            | Widgets           |
| ---------------- | --------------------------------- | -------------------------------- | ----------------- |
| `clients`        | Who runs markets on the platform. | clients, client, set up a client | client status     |
| `packages`       | What clients pay for.             | packages, package                | package usage     |
| `source-catalog` | Systems a market can connect.     | available sources                | source popularity |
| `releases`       | New versions.                     | releases                         | release notice    |
| `billing`        | What clients owe.                 | client bills, client bill        | open bills        |
| `incidents`      | When something breaks.            | incidents                        | incident notice   |

### Procurement

Buy for a company under its rules.

| Domain             | What it is for                                          | Pages                                                                                             | Widgets                                              |
| ------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `home`             | Buying for a company, from the wish to the order.       | my buying, buying task, start a purchase, buying today, hand over my tasks                        | waiting for me, my open purchases, buying shortcuts  |
| `guided-buying`    | Steering people to the right place to buy.              | buying guides, buying guide, ask for something new, where to buy it, suggest a guide              | preferred choice, off-contract warning, guide finder |
| `punchout`         | Connections between buying systems and this market.     | punchout sessions, punchout session, connect a buying system, punchout health, map buyer fields   | failed transfers, connected buyers, last session     |
| `hosted-catalogs`  | Catalogs that suppliers or buyers upload and keep here. | hosted catalogs, hosted catalog, upload a catalog, catalog coverage, map catalog columns          | catalogs to renew, price changes, upload state       |
| `purchase-lists`   | Lists of things bought again and again.                 | shared purchase lists, purchase list, build a purchase list, list usage, share a purchase list    | my usual items, list total, unavailable entries      |
| `blanket-orders`   | Agreed quantities that are called off over time.        | blanket orders, blanket order, set up a blanket order, blanket consumption, call off a quantity   | quantity left, next call-off, expiring blankets      |
| `goods-receipt`    | Recording what actually arrived.                        | expected receipts, goods receipt, record a receipt, receiving accuracy, report a short delivery   | arriving today, unconfirmed receipts, damaged goods  |
| `invoice-matching` | Checking invoices against orders and receipts.          | invoices to match, match result, resolve a mismatch, matching rate, set tolerances                | mismatch count, discount deadlines, blocked value    |
| `purchase-cards`   | Company cards for small purchases.                      | purchase cards, purchase card, request a card, card spending, change a card limit                 | card balance, missing receipts, declined payments    |
| `delivery-points`  | Places where goods are dropped off.                     | delivery points, delivery point, add a delivery point, delivery point usage, book a delivery slot | my delivery point, gate instructions, next arrivals  |
| `buyer-intake`     | The first stop for requests that need a buyer.          | intake requests, intake request, new intake request, intake turnaround, route an intake request   | request status, stuck requests, request types        |
| `savings`          | Projects that lower what the company pays.              | savings projects, savings project, log a saving, savings pipeline, validate a saving              | savings this year, target gap, top categories        |

### Sourcing

Find suppliers and make them compete.

| Domain                     | What it is for                                                 | Pages                                                                                                                           | Widgets                                                   |
| -------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `home`                     | Events where suppliers compete for business.                   | sourcing events, sourcing event, start a sourcing event, sourcing overview, clone a sourcing event                              | events closing soon, unanswered suppliers, my events      |
| `requests-for-information` | Asking the market what it can do, before asking what it costs. | information requests, information request, write an information request, response rate, score the answers                       | answers pending, top respondents, closing date            |
| `requests-for-proposal`    | Formal proposals with price and terms.                         | proposal requests, proposal request, write a proposal request, proposal comparison, evaluate a proposal                         | weighted ranking, evaluator progress, clarification queue |
| `reverse-auctions`         | Auctions in which suppliers bid the price down.                | reverse auctions, reverse auction, set up a reverse auction, auction savings, invite bidders to compete                         | live lowest bid, auction clock, participants online       |
| `supplier-discovery`       | Finding companies you do not buy from yet.                     | supplier search results, supplier candidate, describe what you need, market coverage, invite a candidate                        | new candidates, shortlist size, regional spread           |
| `qualification`            | Checking suppliers before money goes to them.                  | qualification queue, qualification file, send a qualification questionnaire, qualification status, approve a supplier for spend | expiring certificates, files to review, approved share    |
| `scorecards`               | How well suppliers keep their promises.                        | supplier scorecards, supplier scorecard, rate a supplier, scorecard trends, plan an improvement                                 | lowest scores, score movement, reviews due                |
| `awards`                   | Deciding who gets the business.                                | award decisions, award decision, propose an award, award savings, split an award                                                | awaiting sign-off, awarded value, unsuccessful bidders    |
| `category-plans`           | How each kind of spend should be bought.                       | category plans, category plan, draft a category plan, spend by category, review a category plan                                 | plans due, category spend, supplier concentration         |
| `supplier-portal`          | What a supplier sees about its buyers.                         | orders from buyers, buyer order, confirm a buyer order, supplier overview, announce a shipment                                  | unconfirmed orders, payment status, document requests     |
| `supplier-changes`         | Changes to supplier records that need checking.                | change requests, change request, request a data change, change volume, verify a bank change                                     | risky changes, pending verification, turnaround time      |
| `spend-analysis`           | Understanding where company money goes.                        | spend records, spend breakdown, upload spend data, spend cube, classify spend                                                   | maverick spend, top suppliers, classified share           |

### Organization

Run a buying company and its people.

| Domain                  | What it is for                                   | Pages                                                                                                        | Widgets                                                    |
| ----------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| `home`                  | The company itself and the accounts under it.    | company accounts, company account, register a subsidiary, organization overview, merge two accounts          | members joining, account health, setup steps               |
| `units`                 | The parts of a company that buy.                 | business units, business unit, add a business unit, organization chart, move a unit                          | unit switcher, units without approver, unit spending       |
| `members`               | People who may act for the company.              | company members, company member, invite a member, member activity, change member access                      | my colleagues, inactive members, invite status             |
| `roles`                 | Bundles of rights people are given.              | company roles, company role, create a company role, permission coverage, assign a role in bulk               | my permissions, roles without holders, risky combinations  |
| `approval-rules`        | Who must agree before money is spent.            | approval rules, approval rule, write an approval rule, approval paths, test an approval rule                 | who approves this, rule conflicts, slow approvals          |
| `spending-limits`       | How much people and units may spend.             | spending limits, spending limit, set a spending limit, limit usage, request a higher limit                   | my remaining limit, near the limit, raise requests         |
| `delegations`           | Who approves while somebody is away.             | delegations, delegation, hand over approvals, delegation calendar, end a delegation                          | who covers for whom, starting soon, my delegation          |
| `payment-terms`         | When and how your company pays.                  | payment terms, payment term, request payment terms, credit overview, submit credit documents                 | credit left, overdue total, next due date                  |
| `tax-exemptions`        | Proof that some purchases carry no tax.          | exemption certificates, exemption certificate, upload a certificate, exemption coverage, renew a certificate | certificates expiring, covered regions, review state       |
| `account-contacts`      | The people on both sides of the relationship.    | account contacts, account contact, add a contact, relationship overview, message an account team             | my account manager, escalation contact, open conversations |
| `standing-instructions` | Rules every order to your company should follow. | standing instructions, standing instruction, add an instruction, instruction coverage, change packing rules  | active instructions, unread changes, unit exceptions       |
| `account-documents`     | Company papers kept with the account.            | company documents, company document, file a company document, document completeness, request a document      | missing documents, recently filed, signature requests      |

### Contract-pricing

Agree who pays what and keep the prices right.

| Domain                | What it is for                                    | Pages                                                                                                            | Widgets                                                |
| --------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `home`                | Price lists and the agreements behind them.       | price lists, price list, create a price list, pricing overview, copy a price list                                | lists going live, margin warnings, price list reach    |
| `tiers`               | Lower unit prices for larger quantities.          | volume tiers, tier table, define volume tiers, tier uptake, simulate a tier change                               | next tier, tier revenue, unused tiers                  |
| `customer-prices`     | Prices agreed with one customer.                  | customer prices, customer price sheet, add a customer price, customer margin, import customer prices             | prices expiring, below floor, recent overrides         |
| `catalogs`            | Catalogs each account is allowed to see.          | assigned catalogs, assigned catalog, build an assigned catalog, catalog visibility, assign a catalog to accounts | catalog preview, accounts without catalog, new items   |
| `discount-agreements` | Discounts promised in writing.                    | discount agreements, discount agreement, draft a discount agreement, discount leakage, amend a discount          | agreements ending, discount earned, pending amendments |
| `rebates`             | Money paid back when targets are reached.         | rebate programs, rebate program, set up a rebate, rebate accruals, settle a rebate                               | rebate progress, accrued total, due settlements        |
| `price-floors`        | The lowest prices anyone may quote.               | price floors, price floor, set a price floor, floor breaches, request a floor exception                          | blocked quotes, exceptions waiting, floor coverage     |
| `price-changes`       | Price changes planned, approved and applied.      | planned price changes, price change, schedule a price change, change impact, approve a price change              | changes this week, affected accounts, rollback ready   |
| `currencies`          | Prices kept in more than one currency.            | currency price books, currency price book, add a currency price book, exchange exposure, set rounding rules      | rate movement, unpriced currencies, next refresh       |
| `cost-inputs`         | What products cost you, the base of every margin. | cost records, cost record, update costs, margin by item, upload a cost file                                      | margin at risk, stale costs, largest increases         |
| `competitor-watch`    | What others charge for similar things.            | tracked competitor prices, competitor offer, track a competitor price, price position, set a matching rule       | cheaper elsewhere, position shift, watch coverage      |
| `promotion-budgets`   | Money set aside for discounts and promotions.     | promotion budgets, promotion budget, open a promotion budget, budget burn, move promotion money                  | budget remaining, overspend risk, campaign split       |

### Quoting

Configure an offer, price it and close it.

| Domain             | What it is for                               | Pages                                                                                                            | Widgets                                                   |
| ------------------ | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `home`             | Offers to customers from draft to closed.    | quote pipeline, quote file, start a quote, quoting overview, duplicate a quote                                   | quotes expiring, my quotes, win rate                      |
| `configurator`     | Products that are put together from options. | configurable offers, configurable offer, model a configurable offer, option popularity, add a compatibility rule | configuration check, popular options, broken rules        |
| `templates`        | Reusable shapes for quote documents.         | quote templates, quote template, design a quote template, template usage, add a legal block                      | default template, outdated clauses, top templates         |
| `negotiations`     | The back and forth until both agree.         | negotiations, negotiation thread, send a counter offer, negotiation outcomes, set walk-away terms                | awaiting our reply, discount asked, deal temperature      |
| `deal-desk`        | Unusual deals that need a second look.       | deal requests, deal request, submit a deal, deal desk load, decide on a deal                                     | deals waiting, approval time, largest deals               |
| `bundles`          | Products sold together at one price.         | quote bundles, quote bundle, compose a bundle, bundle margin, retire a bundle                                    | best bundle, bundle savings, missing stock                |
| `opportunities`    | Possible sales before there is a quote.      | sales opportunities, sales opportunity, log an opportunity, sales forecast, plan next steps                      | closing this month, stalled opportunities, forecast value |
| `territories`      | Who looks after which customers.             | sales territories, sales territory, draw a territory, territory balance, reassign accounts                       | my territory, coverage gaps, account count                |
| `quotas`           | Targets for each seller.                     | sales quotas, sales quota, set a quota, quota attainment, adjust a quota                                         | my attainment, team leaders, days remaining               |
| `incentives`       | What sellers earn for results.               | sales incentives, incentive plan, create an incentive plan, incentive forecast, dispute an incentive             | earned so far, next threshold, open disputes              |
| `renewals`         | Contracts that come up for renewal.          | upcoming renewals, renewal file, prepare a renewal, renewal rate, record a churn reason                          | renewals at risk, renewal value, owner workload           |
| `order-conversion` | Turning accepted offers into orders.         | accepted quotes, conversion check, convert to an order, conversion funnel, fix conversion errors                 | ready to convert, blocked conversions, converted today    |

### Recurring

Sell by subscription and keep subscribers.

| Domain               | What it is for                                | Pages                                                                                                     | Widgets                                                 |
| -------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `home`               | Everything customers pay for again and again. | subscriptions, subscription file, start a subscription, recurring overview, change a subscription in bulk | recurring revenue, new this week, churn today           |
| `plans`              | The offers people subscribe to.               | subscription plans, subscription plan, design a plan, plan mix, compare plan changes                      | popular plan, trial conversion, plan margin             |
| `usage`              | Measuring what is used and charging for it.   | usage meters, usage meter, define a meter, usage trends, correct usage records                            | usage spikes, unbilled usage, meter status              |
| `billing-runs`       | Creating many invoices at once, on schedule.  | billing runs, billing run, schedule a billing run, billing calendar, rerun failed invoices                | next run, invoices held, run duration                   |
| `dunning`            | Getting failed renewal payments through.      | failed renewals, recovery case, write a dunning schedule, recovery rate, offer a payment pause            | at-risk revenue, retry queue, expiring cards            |
| `delivery-schedules` | When subscribed goods are sent.               | delivery schedules, delivery schedule, change a schedule, upcoming volume, skip a delivery                | next boxes, packing demand, paused schedules            |
| `boxes`              | Curated boxes sent regularly.                 | subscription boxes, box edition, plan a box edition, box satisfaction, choose box contents                | this month's box, swap deadline, stock for boxes        |
| `retention`          | Keeping those who want to leave.              | cancellation requests, cancellation case, build a save offer, retention results, record why they left     | save rate, cancel reasons, offers running               |
| `entitlements`       | What subscribers may use.                     | entitlements, entitlement, grant an entitlement, entitlement usage, revoke access                         | seats in use, expiring access, over-used                |
| `trials`             | Trying before paying.                         | free trials, free trial, set up a trial, trial funnel, extend a trial                                     | trials ending, activation rate, extension requests      |
| `memberships`        | Tiers that give members more.                 | member tiers, member tier, create a member tier, membership value, move members between tiers             | member count, benefit use, renewals due                 |
| `revenue-schedules`  | When prepaid money counts as revenue.         | revenue schedules, revenue schedule, adjust a schedule, deferred revenue, close a revenue month           | recognised this month, deferred balance, unposted lines |

### Seller-success

Help sellers start well and stay in good standing.

| Domain            | What it is for                              | Pages                                                                                                         | Widgets                                                |
| ----------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `home`            | What a seller should do to do well.         | seller tasks, seller task, ask for help with a task, seller today, set selling goals                          | health score, next best action, policy news            |
| `account-health`  | Signs that a shop is in good standing.      | health issues, health issue, appeal a health issue, account health, write an action plan                      | standing, metric at risk, appeal status                |
| `service-levels`  | Shipping and answering on time.             | late orders report, order breach, explain a late order, service levels, set handling times                    | ship on time, response time, cancellation rate         |
| `policy-center`   | The rules for selling here.                 | selling policies, selling policy, acknowledge a policy, policy compliance, ask about a policy                 | unread policies, upcoming changes, my acknowledgements |
| `verification`    | Proving who you are before you get paid.    | verification steps, verification step, submit business proof, verification progress, update ownership details | what is missing, review time, payout hold              |
| `permits`         | Permission to sell in protected categories. | category permits, category permit, apply to sell a category, permit coverage, renew a permit                  | open categories, permits expiring, application state   |
| `listing-quality` | Making listings easier to find and buy.     | listings to improve, listing diagnosis, fix a listing, quality score, rewrite titles in bulk                  | worst listings, score trend, quick fixes               |
| `growth-advisor`  | Ideas to sell more.                         | growth opportunities, growth opportunity, accept a suggestion, growth potential, dismiss suggestions          | missed sales, demand near you, price advice            |
| `academy`         | Learning to sell better.                    | seller lessons, seller lesson, book a coaching call, learning progress, rate a lesson                         | recommended lesson, certificate progress, next webinar |
| `holidays`        | Time off without unhappy buyers.            | closures, closure, plan a closure, selling calendar, set an away message                                      | shop closed soon, peak dates, affected orders          |
| `seller-support`  | Help from the people who run the market.    | my support cases, my support case, open a support case, support response, escalate a case                     | open cases, suggested answers, callback slot           |
| `fee-estimator`   | Knowing the costs before selling.           | fee schedules, fee schedule, estimate my fees, fee breakdown, compare selling plans                           | fee preview, take rate, upcoming fee changes           |

### Catalog-ops

Get many products listed, matched and kept complete.

| Domain               | What it is for                                    | Pages                                                                                                         | Widgets                                             |
| -------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `home`               | Loading many products and keeping them healthy.   | catalog batches, catalog batch, upload products, catalog health, retry a batch                                | batches running, error rate, products live          |
| `feeds`              | Automatic product data from suppliers.            | product feeds, product feed, add a product feed, feed freshness, map feed fields                              | stale feeds, last import, rows rejected             |
| `matching`           | Deciding whether two offers are the same product. | match candidates, match candidate, confirm a match, match rate, propose a new product                         | to review, confident matches, unmatched offers      |
| `offers`             | What sellers offer for a product.                 | offers, offer, add an offer, offer competitiveness, update offers in bulk                                     | winning offers, out of stock offers, price gaps     |
| `variants`           | Sizes and colours of one product.                 | variant families, variant family, group variants, family completeness, split a family                         | broken families, missing sizes, merge suggestions   |
| `attribute-mapping`  | Turning suppliers' words into ours.               | attribute maps, attribute map, map an attribute, mapping coverage, test a mapping                             | unmapped count, new source values, auto mapped      |
| `media-intake`       | Pictures coming in for products.                  | image batches, image review, upload product images, image coverage, crop and tag images                       | missing images, low resolution, background problems |
| `content-enrichment` | Improving product texts.                          | enrichment jobs, enrichment job, request better content, content lift, review suggested text                  | drafts to check, language gaps, lift estimate       |
| `identifiers`        | Barcodes and numbers that name products.          | product identifiers, identifier record, claim an identifier range, identifier conflicts, request an exemption | duplicates found, invalid codes, free numbers       |
| `brand-registry`     | Protecting brands from misuse.                    | registered brands, registered brand, register a brand, brand usage, report a brand misuse                     | my brands, unauthorised sellers, claim status       |
| `lifecycle`          | From launch to the last sale.                     | product lifecycle, product record, retire a product, lifecycle stages, announce a successor                   | ending soon, stock of retiring, successor gaps      |
| `validation-rules`   | Checks that stop bad product data.                | validation rules, validation rule, write a validation rule, rule hit rate, try a rule on samples              | noisiest rule, blocked rows, draft rules            |

### Wholesale

Sell in quantity to dealers and resellers.

| Domain              | What it is for                                        | Pages                                                                                                       | Widgets                                            |
| ------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `home`              | Orders from dealers, and what holds them back today.  | wholesale orders, wholesale order, key in a wholesale order, wholesale today, release held orders           | order intake, credit holds, fill rate              |
| `dealers`           | The businesses that may buy in quantity.              | dealers, dealer profile, appoint a dealer, dealer network, change a dealer level                            | new dealers, dealer ranking, inactive dealers      |
| `applications`      | Businesses asking to become dealers.                  | dealer applications, dealer application, apply as a dealer, application funnel, ask for more proof          | to review, time to approve, regions wanted         |
| `line-sheets`       | Price lists with pictures that dealers order from.    | line sheets, line sheet, compose a line sheet, line sheet reach, schedule a release                         | latest collection, opened by, order by date        |
| `order-grids`       | Sizes and colours ordered side by side.               | order grids, order grid, build an order grid, grid ordering, paste an order                                 | matrix totals, minimum check, cut sizes            |
| `allocations`       | Who gets how much when there isn't enough.            | allocations, allocation, allocate scarce stock, allocation fairness, release unused stock                   | unallocated, unused share, next drop               |
| `pre-season`        | Orders placed months before the goods exist.          | season orders, season order, book a season order, booking progress, amend before cut-off                    | booked value, amendment window, delivery drops     |
| `stock-orders`      | Refills that keep dealers from running out.           | replenishment orders, replenishment order, set auto replenishment, dealer stock levels, upload dealer stock | dealers running low, suggested order, sell through |
| `consigned-stock`   | Goods that sit with dealers but are still ours.       | stock at dealers, dealer consignment, place consigned stock, consignment turnover, report consigned sales   | unsold at dealers, to invoice, counting due        |
| `territory-rules`   | Who may sell where.                                   | dealer territories, dealer territory, grant a territory, territory overlap, request an exclusive area       | overlaps, uncovered demand, expiring grants        |
| `marketing-support` | Money and material for dealers who advertise with us. | co-marketing funds, co-marketing request, claim marketing funds, fund usage, share dealer materials         | funds left, claims waiting, top assets             |
| `dealer-finance`    | What dealers owe, and how much more they may.         | dealer accounts, dealer statement, request a credit extension, receivable ageing, record a dealer payment   | overdue dealers, limit usage, cash expected        |

### Trust-safety

Keep the marketplace lawful and safe.

| Domain                  | What it is for                                    | Pages                                                                                                                 | Widgets                                               |
| ----------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `home`                  | What was reported and still needs a decision.     | safety queue, safety case, open a safety case, safety overview, bulk decide reports                                   | urgent cases, queue age, repeat offenders             |
| `notices`               | Formal notices that content breaks the law.       | legal notices, legal notice, submit a legal notice, notice volume, answer a notifier                                  | deadlines, trusted flaggers, pending replies          |
| `statements-of-reasons` | The reasons we owe people we restrict.            | statements of reasons, statement of reasons, write a statement, restriction mix, template a statement                 | unsent statements, automated share, appeal rate       |
| `appeals`               | People who disagree with a decision.              | appeals, appeal, file an appeal, appeal outcomes, decide an appeal                                                    | appeals waiting, overturned share, oldest appeal      |
| `trader-checks`         | Proof that professional sellers are who they say. | trader records, trader record, request trader details, traceability gaps, suspend a trader                            | incomplete traders, expiring proof, checks today      |
| `listing-screening`     | Listings stopped before buyers saw them.          | screened listings, screening hit, write a screening rule, screening accuracy, add a banned term                       | held listings, false alarms, new terms                |
| `counterfeits`          | Fakes, and the brands they copy.                  | counterfeit reports, counterfeit case, report a fake, brand protection, submit rights proof                           | fakes removed, rights to verify, hot brands           |
| `product-recalls`       | Dangerous products and the people who own them.   | recall notices, recall match, publish a recall warning, recall reach, notify affected buyers                          | buyers to tell, listings pulled, new recalls          |
| `account-risk`          | Accounts that behave like trouble.                | risky accounts, account risk file, restrict an account, risk signals, set a risk rule                                 | risk spikes, linked accounts, blocked logins          |
| `review-integrity`      | Reviews that may not be honest.                   | suspect reviews, suspect review, remove a review, review manipulation, explain a removal                              | bursts detected, incentivised share, waiting reviews  |
| `transparency`          | What we publish about how we moderate.            | transparency reports, transparency report, compile a transparency report, moderation figures, respond to an authority | next report, requests open, median action time        |
| `policy-lab`            | The community rules and how they change.          | community rules, community rule, draft a community rule, rule enforcement, consult on a change                        | rules changing, violations by rule, comments received |

### Commissions

Decide what the marketplace earns and collect it.

| Domain             | What it is for                                    | Pages                                                                                                       | Widgets                                           |
| ------------------ | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `home`             | What the marketplace earns on each sale.          | commission lines, commission line, adjust a commission, take rate overview, correct commissions in bulk     | earned today, effective rate, disputes open       |
| `schedules`        | Rates by category.                                | commission schedules, commission schedule, create a commission schedule, rate coverage, simulate a schedule | unrated categories, upcoming change, average rate |
| `seller-plans`     | Monthly plans that sellers choose from.           | seller plans, seller plan, design a seller plan, plan adoption, move sellers to a plan                      | upgrades, downgrade risk, plan revenue            |
| `listing-fees`     | What sellers pay to list.                         | listing fees, listing fee, set a listing fee, fee revenue, refund a fee                                     | fees today, free allowance, unpaid fees           |
| `incentive-offers` | Fees we give up to win sellers.                   | fee waivers, fee waiver, grant a fee waiver, waiver cost, target new sellers                                | cost this month, expiring waivers, activation     |
| `seller-invoices`  | What we bill sellers each cycle.                  | seller invoices, seller invoice, issue a manual invoice, invoicing cycle, credit a seller                   | cycle status, unpaid invoices, disputed lines     |
| `payout-runs`      | Money going out to sellers.                       | payout runs, payout run, schedule a payout run, cash flow, hold a payout                                    | next payout, held amount, failed transfers        |
| `reserves-holds`   | Money kept back for returns and disputes.         | rolling reserves, rolling reserve, set a reserve, reserve exposure, release a reserve                       | negative balances, release queue, exposure        |
| `reconciliation`   | Bank lines and payments, matched up.              | provider transactions, transaction match, match by hand, unmatched money, import a settlement file          | difference today, unmatched lines, last file      |
| `tax-collection`   | Tax we collect as the marketplace.                | marketplace tax lines, tax line, set a tax responsibility, collected tax, file a marketplace return         | due to authorities, missing tax ids, next filing  |
| `negotiated-terms` | Special agreements with single sellers.           | seller agreements, seller agreement, negotiate seller terms, special rate impact, renew seller terms        | terms expiring, rate exceptions, approval queue   |
| `revenue-planning` | What we expect to earn, and what would change it. | revenue scenarios, revenue scenario, model a scenario, revenue forecast, set revenue targets                | forecast gap, best scenario, driver changes       |

### Seller-relations

Recruit sellers, bring them on and help them grow.

| Domain                | What it is for                              | Pages                                                                                                                   | Widgets                                              |
| --------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `home`                | The sellers each manager looks after.       | seller portfolio, seller account file, add a seller lead, seller base, assign account managers                          | my sellers, at-risk sellers, new this month          |
| `recruitment`         | Businesses we want to sell here.            | seller prospects, seller prospect, record a prospect, recruitment funnel, send an invitation batch                      | response rate, hot prospects, category gaps          |
| `onboarding-program`  | New sellers on the way to their first sale. | sellers onboarding, onboarding file, build an onboarding checklist, onboarding speed, unblock a seller                  | stuck sellers, days to first sale, steps failing     |
| `applications-review` | Who may start selling.                      | seller applications, seller application, decide an application, application mix, design the application                 | awaiting review, approval rate, missing answers      |
| `account-reviews`     | Regular talks about how a seller is doing.  | business reviews, business review, plan a business review, review coverage, agree actions                               | reviews due, open actions, growth versus plan        |
| `assortment-gaps`     | What buyers want and nobody offers.         | assortment gaps, assortment gap, request sellers for a gap, demand without supply, assign a gap                         | unmet searches, biggest gap, gaps closed             |
| `announcements-desk`  | News we send to sellers.                    | seller bulletins, seller bulletin, write a seller bulletin, bulletin reach, target sellers                              | unread bulletins, next send, feedback received       |
| `seller-tiers`        | Levels that reward good selling.            | seller levels, seller level, define a seller level, level distribution, grant a level exception                         | promoted sellers, about to drop, benefit cost        |
| `interventions`       | Sellers who need a serious word.            | seller warnings, seller warning, warn a seller, intervention results, lift a suspension                                 | follow-ups due, improved sellers, repeat warnings    |
| `seller-surveys`      | What sellers think, asked regularly.        | seller surveys, seller survey, ask sellers, seller sentiment, answer seller ideas                                       | sentiment score, top requests, ideas planned         |
| `managed-services`    | Helpers that sellers can hire.              | service providers for sellers, seller service provider, list a service provider, service uptake, match a seller to help | popular services, provider ratings, requests waiting |
| `expansion`           | Taking good sellers to more markets.        | cross-market invitations, expansion case, invite a seller to a market, expansion results, copy listings to a market     | ready sellers, blocked expansions, new revenue       |

### Integrations

Connect other systems and watch them work.

| Domain              | What it is for                                   | Pages                                                                                                              | Widgets                                            |
| ------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| `home`              | Links to other systems, and whether they work.   | connections, connection detail, set up a connection, integration health, rotate credentials                        | failing now, sync volume, expiring credentials     |
| `connector-catalog` | Ready-made connectors to install.                | available connectors, connector profile, request a connector, connector adoption, publish a connector              | new connectors, most used, deprecated              |
| `sync-jobs`         | Runs that carry data back and forth.             | sync runs, sync run, schedule a sync, throughput, replay a run                                                     | running now, next run, slowest job                 |
| `field-mappings`    | Which of their fields is which of ours.          | field mappings, field mapping, map two systems, mapping coverage, add a value translation                          | unmapped fields, broken mappings, last change      |
| `error-queue`       | Messages that didn't get through.                | failed messages, failed message, repair a message, error patterns, set retry rules                                 | queue depth, oldest error, error spike             |
| `erp`               | Sending orders to the books.                     | ledger sync records, ledger sync record, configure order posting, posting status, map accounts for posting         | unposted orders, last posting, mismatched totals   |
| `edi`               | Business documents exchanged machine to machine. | electronic documents, electronic document, onboard a trading partner, message traffic, map a document type         | unacknowledged, rejected messages, partner status  |
| `files`             | Data exchanged as files.                         | file exchanges, file exchange, schedule a file drop, file arrivals, upload a sample file                           | missing file, late arrivals, file size alert       |
| `events-stream`     | Telling other systems when something happens.    | event types, event type, subscribe to events, delivery lag, filter a subscription                                  | lagging consumers, events per minute, dead letters |
| `api-usage`         | Who calls our interface, and how much.           | consumers, consumer usage, set a quota for a consumer, traffic, block a consumer                                   | top consumer, near quota, error share              |
| `environments`      | Test and live setups of the integrations.        | integration environments, integration environment, clone an environment, promotion status, promote a configuration | drift found, pending promotion, last release       |
| `monitoring`        | Alerts about integrations.                       | integration alerts, integration alert, create an alert, uptime, silence an alert                                   | open alerts, uptime today, on call                 |

### Identity

Say who may sign in and what they may do.

| Domain                  | What it is for                              | Pages                                                                                                                    | Widgets                                                     |
| ----------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `home`                  | The accounts and their state.               | accounts, account detail, provision an account, identity overview, deactivate in bulk                                    | sign-ins today, locked accounts, dormant accounts           |
| `single-sign-on`        | Signing in with a company account.          | identity providers, identity provider, add an identity provider, sign-on success, map sign-on claims                     | failing provider, certificate expiry, fallback use          |
| `provisioning`          | Accounts created and removed automatically. | provisioning runs, provisioning run, set up provisioning, provisioning coverage, map a group to a role                   | pending changes, orphan accounts, last sync                 |
| `role-catalog`          | The roles and what they allow.              | platform roles, platform role, create a platform role, permission matrix, compare two roles                              | unused permissions, wide roles, recent changes              |
| `access-requests`       | Asking for more rights.                     | access requests, access request, ask for access, request turnaround, approve access                                      | waiting on me, expiring grants, my access                   |
| `access-reviews`        | Checking now and then who still needs what. | review campaigns, review campaign, start an access review, certification progress, revoke in a review                    | reviews overdue, items left, risky grants                   |
| `separation-of-duties`  | Rights that must not meet in one person.    | conflict rules, conflict rule, define a conflict, conflicts found, grant an exception                                    | open conflicts, exceptions ending, top conflict             |
| `sessions`              | Who is signed in right now.                 | active sessions, session detail, set session rules, session map, end sessions in bulk                                    | concurrent now, odd locations, long sessions                |
| `authentication-policy` | How people must prove who they are.         | sign-in policies, sign-in policy, write a sign-in policy, second factor adoption, reset a second factor                  | without second factor, blocked attempts, policy exceptions  |
| `service-accounts`      | Accounts for machines.                      | service accounts, service account, create a service account, machine access, rotate a secret                             | secrets ageing, unowned accounts, last used                 |
| `delegated-admin`       | Companies that manage their own people.     | delegated administrators, delegated administrator, appoint an administrator, delegation coverage, limit an administrator | companies without admin, recent appointments, admin actions |
| `activity-trail`        | A record of who did what.                   | audit events, audit event, export the trail, activity overview, set a retention period                                   | sensitive actions, after hours, export status               |

### Reporting

Build reports and send them where they are needed.

| Domain               | What it is for                       | Pages                                                                                           | Widgets                                           |
| -------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `home`               | Every report, in one place.          | report library, report view, create a report, reporting overview, organise folders              | favourite reports, shared with me, broken reports |
| `builder`            | Making a report step by step.        | report drafts, report draft, pick columns and filters, column usage, add a calculated field     | preview rows, query cost, field suggestions       |
| `dashboards-studio`  | Screens made of several reports.     | custom dashboards, custom dashboard, design a dashboard, dashboard adoption, share a dashboard  | my dashboard, stale tiles, most viewed            |
| `schedules`          | Reports that arrive by themselves.   | scheduled reports, scheduled report, schedule a report, delivery success, add recipients        | next delivery, failed deliveries, recipient count |
| `data-exports`       | Data taken out as files.             | exports, export job, request an export, export volume, choose an export format                  | ready downloads, running exports, large exports   |
| `data-sources`       | Where report figures come from.      | report datasets, report dataset, add a dataset, dataset freshness, join two datasets            | out of date, row counts, sensitive columns        |
| `metric-definitions` | One agreed meaning for every figure. | defined figures, defined figure, define a figure, figure usage, propose a change to a figure    | disputed figures, owners missing, new figures     |
| `targets`            | Numbers the teams aim for.           | targets, target, set a target, target progress, revise a target                                 | off track, nearly there, owner list               |
| `alerts-on-data`     | Warnings when a figure moves.        | data alerts, data alert, watch a figure, alert activity, tune a threshold                       | fired today, noisy alerts, muted                  |
| `commentary`         | What people say about the figures.   | report notes, report note, annotate a report, discussion activity, ask about a figure           | unanswered, latest notes, mentions of me          |
| `statements-pack`    | Papers for the board.                | board packs, board pack, assemble a board pack, pack readiness, add commentary                  | missing sections, due date, reviewers             |
| `access-to-data`     | Who may see which figures.           | report permissions, report permission, grant report access, sensitive data reach, mask a column | who can see, external shares, access changes      |

### Personalization

Show each person what fits them.

| Domain                  | What it is for                               | Pages                                                                                                           | Widgets                                             |
| ----------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `home`                  | Places where content differs by visitor.     | personalized placements, placement, create a placement, personalization lift, pause placements                  | lift today, traffic covered, conflicts              |
| `audiences`             | Groups of visitors with something in common. | audiences, audience, define an audience, audience sizes, combine audiences                                      | growing audiences, overlap, empty audiences         |
| `signals`               | What behaviour tells us.                     | behavior signals, behavior signal, add a signal, signal coverage, weigh signals                                 | strongest signal, missing data, consent share       |
| `content-targeting`     | Articles and blocks chosen for an audience.  | targeted content, content variant, target a content block, variant reach, set a fallback                        | winning variant, unseen variants, expiring targets  |
| `recommendation-models` | How suggestions are chosen.                  | recommendation strategies, recommendation strategy, configure a strategy, recommendation revenue, exclude items | click rate, cold items, strategy mix                |
| `affinities`            | What people like, by category.               | affinity profiles, affinity profile, tune an affinity, affinity map, merge affinities                           | rising interests, fading interests, cross sell      |
| `journeys-onsite`       | Guided steps across several visits.          | onsite journeys, onsite journey, design a journey, journey completion, add a journey step                       | drop-off step, people inside, journey revenue       |
| `triggered-messages`    | Messages sent when something happens.        | triggered messages, triggered message, set up a trigger, trigger performance, set sending limits                | sent today, fatigue risk, top trigger               |
| `consent-preferences`   | What visitors agreed to.                     | consent records, consent record, design a consent choice, consent rates, honor a withdrawal                     | opt-in trend, purposes missing, expiring consent    |
| `a-b-tests`             | Trying two ways and keeping the better.      | tests, test result, plan a test, test calendar, stop a test early                                               | significant results, running tests, sample progress |
| `personal-offers`       | Offers made for one audience.                | personal offers, personal offer, create a personal offer, offer redemption, cap offer spend                     | redeemed today, spend left, best segment            |
| `profiles`              | What we know about one visitor.              | visitor profiles, visitor profile, merge two profiles, identity resolution, forget a visitor                    | known share, duplicate profiles, recent merges      |

### Merchandising

Arrange what shoppers see and in what order.

| Domain                 | What it is for                                                      | Pages                                                                                                     | Widgets                                        |
| ---------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `home`                 | What a merchandiser has to do today, and what the storefront shows. | merchandising tasks, merchandising task, create a merchandising task, storefront overview, plan the week  | slots empty, today's launches, underperformers |
| `category-curation`    | What shoppers find first inside a category.                         | curated categories, curated category, pin listings, category performance, bury listings                   | pinned items, dead ends, conversion by rank    |
| `ranking-rules`        | What moves up or down in search and category lists.                 | ranking rules, ranking rule, write a boost rule, ranking effect, preview a ranking                        | active boosts, clashing rules, biggest mover   |
| `synonyms`             | Words that mean the same, so no search comes back empty.            | synonym groups, synonym group, add synonyms, zero result searches, redirect a search term                 | no results today, new terms, helpful synonyms  |
| `collections-planning` | What goes live together, and when.                                  | planned collections, planned collection, plan a collection, seasonal calendar, fill a collection by rules | going live, thin collections, sold-out share   |
| `assortment`           | Which goods are carried, and how much choice there is.              | assortment plans, assortment plan, build an assortment, assortment breadth, drop a range                  | range health, gaps, long tail                  |
| `visual`               | Pictures that sell, and the looks built from them.                  | lookbooks, lookbook, compose a lookbook, image engagement, tag shoppable spots                            | top image, spots missing, fresh looks          |
| `slots`                | Places on the storefront that somebody books for a while.           | promotional slots, promotional slot, book a slot, slot yield, price a slot                                | unsold slots, next change, yield today         |
| `cross-sell`           | What is offered next to what.                                       | product pairings, product pairing, pair products, basket affinity, import pairings                        | suggested pairs, attach rate, stale pairs      |
| `labels-badges`        | Small marks on listings, and who earns them.                        | badges, badge, design a badge, badge effect, assign badges by rule                                        | over-badged, expiring badges, click uplift     |
| `brand-stores`         | A corner of the market that belongs to one brand.                   | brand stores, brand store, open a brand store, brand traffic, arrange brand modules                       | brand visits, followers gained, stale stores   |
| `launch-control`       | Sales that open at an exact minute.                                 | timed launches, timed launch, schedule a launch, launch readiness, set a queue for demand                 | countdown, waiting visitors, stock for launch  |

### Rules-engine

Change how the marketplace behaves without a release.

| Domain                | What it is for                                              | Pages                                                                                               | Widgets                                              |
| --------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `home`                | Sets of rules that steer the market without a release.      | rule sets, rule set, create a rule set, rules overview, clone a rule set                            | recently changed, errors in rules, evaluations today |
| `fact-models`         | The things a rule is allowed to know about.                 | fact types, fact type, define a fact type, fact usage, import fact samples                          | unused facts, missing values, schema changes         |
| `simulation`          | Trying a change on old data before real people meet it.     | simulations, simulation result, run a simulation, simulation accuracy, replay past traffic          | changed outcomes, run time, coverage                 |
| `rule-approvals`      | A second pair of eyes before a rule takes effect.           | rules awaiting approval, change review, submit a rule change, review throughput, comment on a rule  | waiting for me, stale reviews, rejected changes      |
| `rule-releases`       | Putting approved rules to work, and taking them back.       | rule releases, rule release, schedule a rule release, release outcomes, roll back a release         | next release, live version, failed checks            |
| `eligibility`         | Who may use an offer, a service or a way to pay.            | eligibility rules, eligibility rule, define who qualifies, eligibility hit rate, check one customer | refused today, borderline cases, rule reach          |
| `fees-rules`          | Extra charges, and who is spared them.                      | surcharge rules, surcharge rule, add a surcharge, surcharge income, exempt a group                  | applied today, complaints, stacked charges           |
| `limits`              | How much one shopper may buy.                               | purchase limits, purchase limit, set a purchase limit, limit effect, unblock a shopper              | limits hit, bot suspicion, top item                  |
| `routing-rules`       | Which team gets which case.                                 | routing rules, routing rule, write a routing rule, routing balance, set a fallback queue            | misrouted, rule order, queue share                   |
| `notifications-logic` | When the market writes to somebody, and when it holds back. | sending conditions, sending condition, define when to notify, suppression figures, test a condition | muted by rule, duplicate risk, channel mix           |
| `rule-library`        | Rule patterns others already got right.                     | rule templates, rule template, publish a rule template, template adoption, use a template           | popular templates, new this month, outdated copies   |
| `decision-log`        | What the rules decided, and why.                            | decisions, decision trace, flag a wrong decision, decision volume, set trace retention              | unexpected results, slow rules, traces stored        |

### Rewards

Reward people for coming back.

| Domain               | What it is for                                       | Pages                                                                                             | Widgets                                             |
| -------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `home`               | Members who collect points, and what they hold.      | reward members, reward account, credit points by hand, program overview, expire points in bulk    | points liability, active members, redemptions today |
| `earning-rules`      | What earns points, and how many.                     | earning rules, earning rule, create an earning rule, points issued, run a double points day       | cost of points, top action, upcoming bonus          |
| `catalog-of-rewards` | What points can buy.                                 | rewards, reward detail, add a reward, reward popularity, restock a reward                         | most wanted, stock of rewards, new rewards          |
| `redemptions`        | Points that were turned into something.              | redemptions, redemption, reverse a redemption, redemption patterns, set redemption limits         | pending, unusual activity, average value            |
| `tiers-program`      | Levels members climb, and what each one gives.       | loyalty levels, loyalty level, design a loyalty level, level movement, grant a level              | near next level, downgrades, perk use               |
| `challenges`         | Small goals with a prize.                            | challenges, challenge, launch a challenge, participation, award a badge                           | joined today, completions, ending soon              |
| `referral-program`   | Members bringing their friends.                      | referrals, referral, set referral terms, referral growth, reject a referral                       | top advocates, pending rewards, fraud flags         |
| `partner-rewards`    | Other firms where points count too.                  | reward partners, reward partner, add a reward partner, partner exchange, settle with a partner    | points in, points out, due amount                   |
| `store-credit`       | Money held on account, to be spent here.             | credit balances, credit account, issue store credit, credit liability, merge balances             | unused credit, issued today, breakage               |
| `gift-programs`      | Firms that send gifts to their people.               | corporate gift programs, gift program, set up a gift program, gift spend, send gifts in bulk      | unopened gifts, budget used, popular choice         |
| `birthdays`          | Something small for a day that matters.              | milestone rewards, milestone reward, create a milestone reward, milestone uptake, exclude members | celebrating today, redeemed, cost                   |
| `program-terms`      | The rules of the programme, in words members accept. | program terms, program term, publish new terms, acceptance rate, notify members of a change       | unaccepted, next change, complaints                 |

### Fulfilment

Decide where each order ships from and see it arrive.

| Domain                 | What it is for                                         | Pages                                                                                                  | Widgets                                               |
| ---------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `home`                 | Orders waiting to leave, and the trouble in their way. | orders to fulfil, fulfilment order, create a manual order, fulfilment control, reassign orders in bulk | at-risk orders, backlog, cut-off clock                |
| `sourcing-rules`       | Which place ships which order.                         | sourcing rules, sourcing rule, write a sourcing rule, rule outcomes, simulate sourcing                 | split rate, top source, fallbacks today               |
| `nodes`                | Warehouses and shops that send parcels.                | fulfilment locations, fulfilment location, add a location, location capacity, pause a location         | capacity today, full locations, opening hours         |
| `availability-promise` | What we can promise to whom, and by when.              | availability pools, availability pool, set safety stock, promise accuracy, block stock for a channel   | low availability, broken promises, next replenishment |
| `splits`               | Orders that travel in more than one parcel.            | split orders, split plan, split an order, split cost, merge parcels                                    | parcels per order, avoidable splits, waiting lines    |
| `backorders`           | Sold, but still on the way to us.                      | backorders, backorder, offer a substitute, backorder ageing, move a promise date                       | oldest backorder, incoming stock, customers to tell   |
| `preorders`            | Selling what hasn’t arrived yet.                       | preorder campaigns, preorder campaign, open a preorder, preorder demand, allocate arriving stock       | units reserved, launch countdown, allocation gap      |
| `store-fulfilment`     | Shops that pick and hand over orders.                  | store orders, store order, reject a store order, store performance, hand over to a courier             | waiting in store, pick time, rejected share           |
| `dropship`             | Goods the supplier sends straight to the buyer.        | direct shipments, direct shipment, send an order to a supplier, supplier speed, chase a shipment       | unacknowledged, supplier delay, tracking gaps         |
| `exceptions`           | Orders that fell off the normal path.                  | order exceptions, order exception, resolve an exception, exception causes, reassign exceptions         | new exceptions, oldest open, cause of the day         |
| `pickup-network`       | Places where buyers collect parcels.                   | pickup points, pickup point, register a pickup point, pickup usage, change pickup hours                | nearest point, shelf space, expiring holds            |
| `peak-readiness`       | Getting ready for the busiest weeks.                   | peak plans, peak plan, draft a peak plan, peak readiness, book extra capacity                          | forecast load, open actions, capacity gap             |

### Returns-center

Take things back and recover their value.

| Domain             | What it is for                                      | Pages                                                                                                   | Widgets                                           |
| ------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `home`             | Goods coming back, and the decisions they wait for. | return requests, return request, open a return for a customer, returns overview, decide returns in bulk | returns today, awaiting decision, refund backlog  |
| `policies`         | What may come back, and for how long.               | return policies, return policy, write a return policy, policy effect, preview a policy                  | exceptions made, window length, policy gaps       |
| `reasons`          | Why people send things back.                        | return reasons, return reason, add a return reason, reason trends, merge reasons                        | top reason, rising reason, product hotspots       |
| `labels`           | Labels that bring parcels home.                     | return labels, return label, issue a return label, label cost, set label rules                          | labels this week, cost per return, unused spend   |
| `receiving`        | Parcels arriving at the returns dock.               | inbound returns, inbound return, receive a return, inbound volume, flag a wrong item                    | arriving today, unmatched parcels, dock queue     |
| `inspection`       | Looking at what came back and judging it.           | inspection queue, inspection result, grade a returned item, grade mix, set grading criteria             | to inspect, disposal share, inspector pace        |
| `refund-decisions` | How much money goes back.                           | pending refunds, refund decision, approve a partial refund, refund cost, set automatic refunds          | refunds waiting, auto refund share, large refunds |
| `exchanges`        | Swapping instead of refunding.                      | exchanges, exchange, offer an exchange, exchange rate, ship a replacement                               | kept revenue, popular swaps, stock for swaps      |
| `disposition`      | What happens to goods after inspection.             | disposition lots, disposition lot, choose a disposition, recovered value, send to a liquidator          | recovery rate, lots waiting, write-off total      |
| `vendor-returns`   | Sending faulty goods back to who made them.         | vendor returns, vendor return, request a vendor return, vendor credits, record a credit note            | credits due, vendor disputes, aging returns       |
| `abuse-screening`  | Returns that look like a habit, not bad luck.       | flagged returners, return risk case, review a flagged return, abuse patterns, set return limits         | high risk today, pattern alerts, blocked returns  |
| `drop-off`         | Places where buyers hand returns in.                | drop-off locations, drop-off location, add a drop-off location, drop-off volume, schedule a collection  | nearest drop-off, bins full, next collection      |

### Shipping-desk

Choose carriers, price postage and follow parcels.

| Domain             | What it is for                                 | Pages                                                                                                    | Widgets                                            |
| ------------------ | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `home`             | Parcels made, sent and followed.               | parcels, parcel record, create a shipment, shipping today, print labels in bulk                          | in transit, delivery problems, labels to print     |
| `carriers`         | The firms that carry our parcels.              | carriers, carrier profile, add a carrier, carrier mix, connect a carrier account                         | best carrier, contract end, service outages        |
| `rate-cards`       | What each carrier charges.                     | rate cards, rate card, upload a rate card, rate comparison, simulate new rates                           | cheapest lane, rate increase, surcharges           |
| `checkout-options` | The delivery choices a buyer sees.             | delivery options, delivery option, create a delivery option, option uptake, order options at checkout    | chosen option, promise hit rate, free shipping gap |
| `zones`            | Areas with their own prices and days.          | shipping zones, shipping zone, define a zone, zone coverage, exclude an address                          | uncovered regions, zone demand, island surcharges  |
| `packaging`        | Boxes and bags, and what goes in them.         | package types, package type, add a package type, packing efficiency, assign packaging rules              | void space, box stock, dimension gaps              |
| `tracking`         | Following parcels and telling people.          | tracking events, tracking timeline, report a tracking fault, tracking coverage, design tracking messages | stuck parcels, message opens, exception feed       |
| `carrier-claims`   | Getting money back for lost or broken parcels. | carrier claims, carrier claim, file a carrier claim, claim recovery, add claim evidence                  | claim deadline, recovered money, open claims       |
| `freight`          | Pallets and loads that don’t fit a parcel.     | freight bookings, freight booking, request a freight quote, freight spend, book a freight slot           | awaiting quotes, next loading, lane cost           |
| `freight-audit`    | Checking what carriers bill.                   | carrier invoices, carrier invoice check, dispute a surcharge, billing accuracy, set audit rules          | overcharges found, credits pending, audit coverage |
| `pickups`          | Carriers coming to collect.                    | carrier pickups, carrier pickup, book a pickup, pickup reliability, change a pickup window               | next pickup, parcels staged, missed today          |
| `customs-papers`   | Papers that let parcels cross borders.         | customs documents, customs declaration, prepare a declaration, clearance time, add commodity codes       | held at border, missing codes, duty estimate       |

### Cross-border

Sell into other countries without surprises.

| Domain                | What it is for                                     | Pages                                                                                                          | Widgets                                           |
| --------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `home`                | The countries we sell into, and how each is doing. | destination countries, country file, open a destination, cross-border overview, pause a destination            | top destinations, readiness, new restrictions     |
| `duties`              | Charges at the border, and the price after them.   | duty rates, duty rate, add a duty rate, landed cost, simulate a landed cost                                    | duty share, changed rates, unclassified goods     |
| `commodity-codes`     | The customs code of every product.                 | classified products, classification record, classify a product, classification coverage, review a suggestion   | to classify, confidence, code changes             |
| `restrictions`        | What may not be sold where.                        | trade restrictions, trade restriction, add a restriction, blocked demand, request a license check              | blocked orders, new bans, affected listings       |
| `import-taxes`        | Tax owed where the goods arrive.                   | import tax returns, import tax return, file an import tax return, tax by country, register for a tax           | next filing, thresholds near, unpaid tax          |
| `translations`        | Listings in the buyer’s language.                  | listing translations, listing translation, order a translation, language coverage, edit a glossary term        | missing languages, review queue, word budget      |
| `local-payments`      | How buyers in each country like to pay.            | payment methods by country, local payment method, enable a payment method, method acceptance, set method order | preferred method, declines abroad, fee per method |
| `brokers`             | Agents who clear our goods at borders.             | customs brokers, customs broker, appoint a broker, broker performance, send broker instructions                | shipments with broker, broker response, fee total |
| `trade-agreements`    | Proof of origin, and the lower duty it earns.      | origin declarations, origin declaration, request an origin proof, preference usage, upload an agreement        | missing proofs, saved duty, expiring proofs       |
| `sizing-localization` | Sizes that mean the same in every country.         | size conversions, size conversion table, add a conversion, fit complaints by country, test a conversion        | wrong size returns, table gaps, unit mismatch     |
| `local-rules`         | Laws on selling that differ from place to place.   | local selling rules, local selling rule, record a local rule, compliance by country, assess a new market       | deadlines ahead, open gaps, rule owners           |
| `exchange-risk`       | Money in other currencies, and what it might lose. | currency positions, currency position, record a hedge, exposure overview, set a settlement currency            | exposure today, rate alert, hedged share          |

### Insurance

Cover goods and transactions and handle what goes wrong.

| Domain                  | What it is for                           | Pages                                                                                                  | Widgets                                                |
| ----------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `home`                  | Policies sold, and what they protect.    | policies sold, cover record, issue a cover, insurance overview, cancel covers in bulk                  | covers active, premium today, claims open              |
| `products`              | The kinds of cover on offer.             | cover products, cover product, design a cover product, product performance, set exclusions             | best seller, loss ratio, attach rate                   |
| `quotes`                | Prices offered for a cover.              | cover quotes, cover quote, quote a cover, quote conversion, adjust a premium                           | quotes open, conversion today, referrals               |
| `underwriting`          | Risks a person has to look at.           | referred risks, referred risk, decide on a risk, underwriting load, write an underwriting rule         | waiting risks, decision time, declined share           |
| `claims-handling`       | Losses reported, and what we pay.        | cover claims, cover claim file, report a loss, claim pipeline, record a settlement                     | new losses, reserve total, oldest claim                |
| `assessors`             | Experts who inspect the damage.          | loss assessors, loss assessor, assign an assessor, assessor turnaround, submit an assessment           | assessments due, available assessors, average estimate |
| `premiums`              | What holders owe and have paid.          | premium invoices, premium invoice, charge a premium, premium collection, arrange instalments           | overdue premiums, collected share, refunds due         |
| `renewals-desk`         | Covers about to run out.                 | covers due, renewal offer, send a renewal offer, renewal outcomes, change renewal terms                | due this week, retention, price complaints             |
| `insurer-partners`      | Firms that carry the risk.               | insurers, insurer, add an insurer, insurer comparison, agree a commission                              | capacity left, commission due, contract renewals       |
| `fraud-screening`       | Claims that don’t add up.                | suspicious claims, suspicion file, investigate a claim, fraud signals, tune a signal                   | alerts today, saved amount, linked claims              |
| `certificates-of-cover` | Papers that prove somebody is covered.   | cover certificates, cover certificate, issue a certificate, certificate delivery, reissue certificates | unsent certificates, downloads, verification checks    |
| `reserves`              | Money set aside for claims not yet paid. | claim reserves, claim reserve, adjust a reserve, reserve development, close a reserve period           | reserve change, shortfall risk, large losses           |

### Rentals

Rent things out by the day and get them back.

| Domain                  | What it is for                                                 | Pages                                                                                           | Widgets                                            |
| ----------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `home`                  | Everything that is rented out, from the request to the return. | my rentals, rental record, start a rental, rental desk, extend a rental                         | out now, due back, overdue rentals                 |
| `fleet-of-assets`       | The things that can be rented, and how busy they are.          | rentable assets, rentable asset, add a rentable asset, utilisation, set maintenance buffers     | idle assets, most rented, in repair                |
| `rate-plans`            | What a day, a week and a month cost.                           | rental rates, rental rate, create a rental rate, rate performance, add seasonal prices          | weekend uplift, average day rate, rate gaps        |
| `availability-calendar` | What is free, what is taken, and when.                         | reservations ahead, reservation, reserve an asset, occupancy, block dates                       | free this week, conflicts, next handover           |
| `handovers`             | The moment something changes hands.                            | handovers today, handover record, record a handover, handover punctuality, report missing parts | next pickup, unsigned handovers, photos missing    |
| `damage`                | Damage found, what it costs, and who pays.                     | damage reports, damage report, report damage, damage cost, charge for damage                    | open damage, repair time, charges disputed         |
| `deposits`              | Money held until the asset is back and well.                   | deposits held, deposit, take a deposit, deposit overview, release a deposit                     | to release, held total, disputed deposits          |
| `late-returns`          | Rentals that should be back and are not.                       | late rentals, late case, send a late reminder, lateness trends, waive a late fee                | overdue today, fees earned, repeat latecomers      |
| `renter-checks`         | Making sure the renter may drive or operate it.                | renter checks, renter check, submit renter documents, approval rates, set renter requirements   | checks waiting, licences expiring, trusted renters |
| `delivery-runs`         | Bringing rentals to people and fetching them again.            | rental deliveries, rental delivery, schedule a delivery run, delivery load, assign a driver     | runs today, unassigned, distance today             |
| `long-term`             | Rentals that last months, with a contract.                     | rental agreements, rental agreement, draft a long rental, agreement value, swap an asset        | renewals due, monthly billing, mileage limits      |
| `asset-returns`         | Checking assets back in and getting them ready.                | assets to check in, check-in record, check in an asset, turnaround time, schedule cleaning      | arriving back, ready to rent, cleaning queue       |

### Helpdesk

Answer every question and keep the promise on time.

| Domain            | What it is for                                      | Pages                                                                                                  | Widgets                                          |
| ----------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| `home`            | Every question customers ask, until it is answered. | ticket queue, ticket file, log a ticket, desk today, change tickets in bulk                            | breaching soon, unassigned, my queue             |
| `queues`          | Who takes which kind of question.                   | support queues, support queue, create a queue, queue balance, route by skill                           | longest wait, agents free, overflow              |
| `agents`          | The people who answer.                              | support agents, support agent, invite an agent, agent workload, set agent skills                       | on duty, resolved today, skill gaps              |
| `sla`             | How quickly customers hear from us.                 | service promises, service promise, define a service promise, promise attainment, set business hours    | clock running, attainment today, paused clocks   |
| `macros`          | Answers written once and used often.                | saved replies, saved reply, write a saved reply, reply usage, organise reply folders                   | suggested reply, top replies, stale replies      |
| `knowledge`       | Help texts customers can read themselves.           | knowledge articles, knowledge article, draft an article, deflection, flag an outdated article          | top searches, gaps found, due for review         |
| `calls`           | Phone calls, what was said, and who calls back.     | call log, call record, log a call, call volume, schedule a callback                                    | waiting callers, callback due, average talk      |
| `live-chat`       | Questions answered while the customer waits.        | chat sessions, chat transcript, configure chat hours, chat load, write a greeting                      | visitors waiting, chats active, offline messages |
| `satisfaction`    | What customers thought of the help.                 | survey answers, survey answer, design a satisfaction survey, satisfaction trend, follow up a bad score | score today, unhappy customers, comment themes   |
| `escalations`     | Tickets that need more than the desk can give.      | escalations, escalation, escalate a ticket, escalation causes, assign an owner                         | open escalations, executive cases, time open     |
| `problem-records` | One fault behind many tickets.                      | known problems, known problem, record a known problem, problem impact, link tickets to a problem       | affected customers, workaround, fix status       |
| `desk-settings`   | Forms and rules that shape how tickets arrive.      | ticket forms, ticket form, build a ticket form, field completion, add a ticket rule                    | broken rules, unused fields, form drop-off       |

### Projects

Plan work across teams and see it done.

| Domain                | What it is for                                    | Pages                                                                                                 | Widgets                                        |
| --------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `home`                | Every project, its state and its people.          | projects, project page, start a project, project portfolio, archive projects                          | my projects, at risk, due this week            |
| `boards`              | Tasks in columns, so everybody sees what is next. | work boards, work board, create a board, flow overview, set work limits                               | in progress, blocked cards, cycle time         |
| `milestones`          | The dates a project must hit.                     | milestones, milestone, plan a milestone, roadmap, move a milestone                                    | next milestone, slipping, completed            |
| `resources`           | Who is free, who is booked, and on what.          | team capacity, person's allocation, book a person, utilisation, request a skill                       | overbooked, free capacity, upcoming leave      |
| `time-on-projects`    | Hours spent, checked and added up.                | project hours, hour record, log project hours, hours by project, approve project hours                | unlogged days, budget of hours, top projects   |
| `risks`               | What might go wrong, and what we do about it.     | risk register, risk, raise a risk, risk heatmap, plan a mitigation                                    | high risks, overdue actions, new risks         |
| `change-requests`     | Asking to change what was agreed.                 | project changes, project change, request a change, change impact, decide on a change                  | waiting decision, cost added, time added       |
| `project-budgets`     | What a project may spend, and what it has.        | project budgets, project budget, set a project budget, burn rate, reforecast a project                | over budget, remaining, commitments            |
| `meetings`            | Meetings, their notes and what was decided.       | meetings, meeting record, plan a meeting, meeting load, record decisions                              | next meeting, open actions, missing minutes    |
| `templates`           | Proven starting points for new work.              | project templates, project template, make a project template, template results, start from a template | popular template, average duration, checklists |
| `vendors-on-projects` | Outside firms working on projects.                | project vendors, project vendor, engage a vendor, vendor spend, accept a deliverable                  | deliverables due, unpaid work, vendor rating   |
| `lessons`             | What teams learned, kept for the next one.        | lessons learned, lesson, record a lesson, recurring themes, propose an improvement                    | recent lessons, themes, unreviewed             |

### Planning

Forecast demand and have the right stock.

| Domain                   | What it is for                                                  | Pages                                                                                                        | Widgets                                           |
| ------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| `home`                   | The rounds in which demand, stock and money are agreed.         | planning cycles, planning cycle, open a planning cycle, planning overview, lock a cycle                      | cycle deadline, inputs missing, forecast headline |
| `demand`                 | What we expect to sell.                                         | demand forecasts, item forecast, override a forecast, forecast accuracy, add an event effect                 | biggest error, spiking items, overrides           |
| `supply`                 | Getting goods in before they are needed.                        | supply plans, supply plan, propose purchases, inbound coverage, expedite supply                              | shortfall ahead, late inbound, cover in weeks     |
| `inventory-targets`      | How much stock each item should have.                           | stock targets, stock target, set a stock target, target adherence, apply targets in bulk                     | overstock, understock, target changes             |
| `open-to-buy`            | How much money is still free for buying.                        | buying budgets, buying budget, allocate buying budget, open to buy, move budget between categories           | left to spend, committed, overbought              |
| `markdowns`              | Lowering prices so old stock sells.                             | markdown plans, markdown plan, plan a markdown, sell-through, approve a markdown                             | aging stock, next wave, margin given              |
| `new-products`           | Bringing new goods in with no history to lean on.               | product introductions, product introduction, forecast a new product, launch accuracy, pick a comparable item | launches ahead, early sales, forecast gap         |
| `capacity`               | Room and hands in warehouses and shops.                         | capacity plans, capacity plan, plan warehouse capacity, space outlook, reserve overflow space                | space left, peak week, labour need                |
| `scenarios`              | Trying a decision on paper first.                               | what-if scenarios, what-if scenario, build a scenario, scenario comparison, adopt a scenario                 | best case, worst case, key assumption             |
| `supplier-collaboration` | Telling suppliers what is coming, and hearing what they can do. | shared forecasts, shared forecast, share a forecast, commitment coverage, record a supplier commitment       | unconfirmed, capacity warnings, lead time shifts  |
| `lead-times`             | How long goods take to arrive.                                  | lead times, lead time record, adjust a lead time, lead time trends, flag a disruption                        | longest lead, getting worse, disruption news      |
| `allocation-planning`    | Deciding which shop gets how much.                              | store allocations, store allocation, plan a store allocation, allocation balance, transfer between stores    | starved stores, surplus stores, transfers due     |

### Facilities

Keep buildings and equipment working.

| Domain               | What it is for                            | Pages                                                                                                           | Widgets                                        |
| -------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `home`               | Repairs and jobs around the buildings.    | work orders, work order, raise a work order, facilities today, assign work orders                               | urgent jobs, waiting parts, technicians out    |
| `equipment`          | What the buildings run on.                | equipment, equipment record, register equipment, equipment age, transfer equipment                              | warranty ending, frequent failures, downtime   |
| `preventive`         | Service before things break.              | maintenance schedules, maintenance schedule, create a maintenance schedule, schedule compliance, skip a service | due service, overdue, next month load          |
| `contractors`        | Outside tradespeople we call.             | contractors, contractor profile, approve a contractor, contractor performance, book a contractor                | on site now, expiring insurance, response time |
| `spaces`             | Rooms people can book and use.            | rooms and spaces, space, book a room, space usage, report a space problem                                       | free now, my booking, crowded floors           |
| `energy`             | Power, heat and water, read and compared. | meter readings, meter, record a reading, energy use, set a saving goal                                          | use today, unusual use, cost forecast          |
| `safety-walks`       | Walking through and writing down hazards. | safety inspections, safety inspection, run a safety inspection, findings overview, close a finding              | open findings, next inspection, repeat issues  |
| `keys-and-badges`    | Who can open which door.                  | access badges, access badge, issue a badge, badge holdings, report a lost badge                                 | unreturned, expiring, visitors today           |
| `visitors-log`       | Guests who come and go.                   | visitor passes, visitor pass, register a visitor, visitor traffic, sign a visitor out                           | expected today, still inside, hosts to tell    |
| `cleaning`           | Keeping rooms clean, round by round.      | cleaning rounds, cleaning round, plan a cleaning round, round completion, report a spill                        | next round, missed areas, supplies low         |
| `spare-supplies`     | Bulbs, soap and spare parts.              | facility supplies, supply item, request supplies, supply consumption, reorder supplies                          | running out, pending requests, monthly spend   |
| `building-incidents` | Leaks, fires, break-ins and the like.     | building incidents, building incident, report an incident, incident trends, record a follow-up                  | open incidents, days since, near misses        |

### Quality

Check what is sold and fix what goes wrong.

| Domain               | What it is for                                    | Pages                                                                                                                 | Widgets                                               |
| -------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `home`               | Problems found in goods and how they are handled. | quality findings, quality finding, record a finding, quality overview, assign findings                                | open findings, severity mix, actions overdue          |
| `inspection-plans`   | What to check, and how closely.                   | inspection plans, inspection plan, write an inspection plan, inspection coverage, sample size rules                   | uncovered categories, due inspections, new versions   |
| `incoming`           | Checking goods as they arrive.                    | incoming inspections, incoming inspection, inspect a delivery, acceptance rate, reject a batch                        | batches waiting, failing supplier, hold area          |
| `nonconformities`    | Goods that do not meet the standard.              | nonconformities, nonconformity, report a nonconformity, defect pareto, decide what to do with stock                   | cost of quality, top defect, repeat defects           |
| `corrective-actions` | Fixing the cause so it does not return.           | corrective actions, corrective action, open a corrective action, action effectiveness, verify an action               | overdue actions, awaiting verification, owners        |
| `audits-supplier`    | Visiting suppliers to see how they work.          | supplier audits, supplier audit, plan a supplier audit, audit results, record audit findings                          | next audit, low scores, open findings                 |
| `lab-tests`          | Tests done by laboratories.                       | test reports, test report, request a lab test, test pass rate, upload a test result                                   | failed tests, expiring reports, lab turnaround        |
| `standards`          | The rules products must meet.                     | product standards, product standard, adopt a standard, standard coverage, assess a gap                                | changes ahead, non-covered, owners                    |
| `complaint-analysis` | What customers say is wrong with products.        | quality complaints, quality complaint, link a complaint to a product, complaint rate, start an investigation          | rising complaints, worst product, open investigations |
| `batch-tracing`      | Where each batch came from and went.              | batches, batch record, register a batch, batch spread, quarantine a batch                                             | expiring batches, traced units, quarantine            |
| `authentication-lab` | Checking that goods are genuine.                  | items to authenticate, authentication result, record an authentication, authenticity rate, issue an authenticity card | in the queue, fakes found, turnaround                 |
| `photo-standards`    | Pictures that show goods truthfully.              | photo reviews, photo review, set photo guidelines, photo compliance, ask for new photos                               | failing photos, guideline views, resubmitted          |

### Sustainability

Measure the footprint and shrink it.

| Domain                | What it is for                                        | Pages                                                                                                          | Widgets                                           |
| --------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `home`                | Work that shrinks the footprint, and whether it does. | sustainability initiatives, initiative, start an initiative, footprint overview, report progress               | emissions trend, goal gap, next report            |
| `emissions`           | Greenhouse gases, source by source.                   | emission records, emission record, add activity data, emissions by source, upload a utility bill               | largest source, data gaps, year to date           |
| `product-footprint`   | What each product costs the climate.                  | product footprints, product footprint, declare a footprint, footprint coverage, compare materials              | missing data, best in class, claims to check      |
| `green-claims`        | Saying only what we can prove.                        | environmental claims, environmental claim, substantiate a claim, claim compliance, withdraw a claim            | unproven claims, expiring proof, flagged listings |
| `packaging-footprint` | What we wrap goods in, and how much.                  | packaging materials, packaging material, record packaging weights, recycled content, file a packaging return   | fees due, recyclable share, overpacked            |
| `circular`            | Taking used goods back and selling them again.        | trade-in offers, trade-in offer, make a trade-in offer, circular revenue, accept a traded item                 | waiting valuation, resale value, items diverted   |
| `supplier-footprint`  | Asking suppliers for their figures.                   | supplier disclosures, supplier disclosure, request a disclosure, disclosure rate, score a disclosure           | overdue suppliers, highest impact, improved       |
| `offsets`             | Paying for reductions elsewhere, after our own.       | offset purchases, offset purchase, buy offsets, offset balance, retire offsets                                 | balance left, project mix, customer contributions |
| `low-impact-delivery` | Delivery choices that are easier on the air.          | green delivery options, green delivery option, add a green option, green option uptake, reward slower delivery | chosen green, saved emissions, eligible lanes     |
| `repairability`       | Helping things last longer.                           | repair information, repair sheet, publish repair information, repairability scores, add spare part links       | parts available, low scores, requests             |
| `waste`               | What is thrown away and where it goes.                | waste records, waste record, log waste, diversion rate, book a waste collection                                | sorting errors, next collection, cost of waste    |
| `disclosures`         | The yearly account to authorities and the public.     | sustainability disclosures, disclosure, draft a disclosure, disclosure readiness, assign a data point          | missing data points, due date, assurance state    |

### Treasury

Look after money, risk and credit.

| Domain                | What it is for                                       | Pages                                                                                               | Widgets                                            |
| --------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `home`                | Accounts, what moves through them, and what is left. | bank accounts, bank account, open a bank account, cash position, move money                         | cash today, low balances, pending moves            |
| `cash-forecast`       | What will come in and go out.                        | cash forecasts, cash forecast, adjust a forecast, runway, add an expected payment                   | next shortfall, inflows, outflows                  |
| `payment-approvals`   | A second look before money leaves.                   | payments to release, payment release, create a payment batch, release overview, reject a payment    | awaiting two signatures, cut-off time, batch total |
| `credit-risk`         | How far we trust customers to pay later.             | credit files, credit file, assess credit, exposure by customer, change a credit limit               | watch list, overdue exposure, reviews due          |
| `collections-agency`  | Debts handed to a collector.                         | collection cases, collection case, hand over a debt, recovery figures, record a repayment plan      | promises due, recovered, write-offs                |
| `chargebacks`         | Card payments taken back.                            | chargebacks, chargeback file, answer a chargeback, chargeback ratio, add evidence                   | respond by, at-risk amount, ratio alert            |
| `payment-providers`   | Companies that move our customers' money.            | payment providers, payment provider, add a payment provider, provider costs, change payment routing | cheapest route, decline rate, outages              |
| `loans`               | Money borrowed and on what terms.                    | credit facilities, credit facility, record a facility, debt overview, draw on a facility            | headroom, next interest, covenants                 |
| `guarantees`          | Promises a bank makes on our behalf.                 | bank guarantees, bank guarantee, request a guarantee, guarantee exposure, release a guarantee       | expiring, committed amount, claims                 |
| `currency-conversion` | Changing one currency into another.                  | conversions, conversion record, convert currency, conversion cost, set auto conversion              | best rate today, spread paid, scheduled            |
| `fraud-payments`      | Payments that look wrong.                            | flagged payments, flagged payment, review a payment, fraud losses, write a payment rule             | held payments, false declines, loss rate           |
| `period-close`        | Closing the books at the end of a month.             | close checklists, close task, add a close task, close progress, sign off a period                   | days to close, blockers, my tasks                  |

### Field-service

Send someone to install, fix or set up.

| Domain              | What it is for                             | Pages                                                                                                     | Widgets                                           |
| ------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `home`              | Visits to customers, from request to done. | service visits, service visit, request a visit, visits overview, reschedule visits                        | next visit, technician on the way, visit history  |
| `dispatch`          | Who goes where, in which order.            | dispatch board, dispatch slot, assign a visit, dispatch load, swap technicians                            | gaps today, running late, travel time             |
| `technicians`       | The people who do the work on site.        | technicians, technician profile, add a technician, skill coverage, record a certification                 | available now, expiring skills, ratings           |
| `service-catalog`   | What we offer to do, and for how much.     | service packages, service package, create a service package, package sales, set visit durations           | popular service, duration accuracy, add-ons       |
| `site-surveys`      | Looking at a place before the work.        | site surveys, site survey, fill in a site survey, survey outcomes, attach site photos                     | surveys pending, access notes, hazards            |
| `installation-jobs` | Setting things up at the customer.         | installations, installation job, plan an installation, first-time fix rate, sign off an installation      | today's installs, missing parts, sign-off pending |
| `parts-on-van`      | What each van carries.                     | van stock, van stock record, restock a van, parts usage, transfer parts                                   | low on van, parts used, reorder                   |
| `service-contracts` | Ongoing care for a yearly fee.             | service contracts, service contract, sell a service contract, contract renewals, log an entitlement visit | visits left, renewing soon, response target       |
| `quotes-on-site`    | Prices given at the customer's door.       | on-site quotes, on-site quote, quote on site, upsell value, collect a signature                           | quotes today, acceptance, follow-ups              |
| `visit-payments`    | Getting paid for visits.                   | visit invoices, visit invoice, take payment on site, collection rate, apply a call-out fee                | unpaid visits, taken today, disputes              |
| `customer-ratings`  | What customers thought of the visit.       | visit ratings, visit rating, rate a visit, rating trends, answer a rating                                 | average score, low ratings, praise                |
| `remote-help`       | Fixing things without driving there.       | remote sessions, remote session, start a remote session, remote fix rate, send setup instructions         | waiting customers, saved visits, session length   |

### Records

Look up any record of the market.

| Domain       | What it is for | Pages                                                                                                                                                                                                                                                                                                                                                                                                         | Widgets                                                                            |
| ------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `people`     |                | users, user record, addresses, address record, sellers, seller record, companies, company record, clients, client record, partners, partner record, roles, role record                                                                                                                                                                                                                                        |                                                                                    |
| `catalog`    |                | categories, category record, listings, listing record, collections, collection record, media assets, media asset record, guides, guide record, articles, article record, reviews, review record, questions, question record, catalogs, catalog record                                                                                                                                                         |                                                                                    |
| `sales`      |                | offers, offer record, orders, order record, bookings, booking record, quotes, quote record, invoices, invoice record, claims, claim record, promotions, promotion record, subscriptions, subscription record, contracts, contract record, price lists, price list record, rate cards, rate card record                                                                                                        |                                                                                    |
| `money`      |                | payments, payment record, payouts, payout record, ledger accounts, ledger account record, ledger entries, ledger entry record, bank transactions, bank transaction record, budgets, budget record, covers, cover record, reports, report record                                                                                                                                                               |                                                                                    |
| `stock`      |                | items, item record, stock items, stock item record, stock movements, stock movement record, storage places, storage place record, suppliers, supplier record, supplier prices, supplier price record, purchase orders, purchase order record, requisitions, requisition record, recalls, recall record, assets, asset record                                                                                  |                                                                                    |
| `logistics`  |                | shipments, shipment record, vehicles, vehicle record, routes, route record, delivery areas, delivery area record, carriers, carrier record, stores, store record, tills, till record, rentals, rental record, repairs, repair record                                                                                                                                                                          |                                                                                    |
| `auctions`   |                | auction sales, auction sale record, consignments, consignment record, lots, lot record, bidders, bidder record, bids, bid record, live shows, live show record, venues, venue record, venue events, venue event record, seasons, season record, tickets, ticket record, plans, plan record                                                                                                                    |                                                                                    |
| `outreach`   |                | campaigns, campaign record, marketing campaigns, marketing campaign record, message templates, message template record, notifications, notification record, conversations, conversation record, segments, segment record, experiments, experiment record, rewards, reward record, goals, goal record                                                                                                          |                                                                                    |
| `work`       |                | tasks, task record, shifts, shift record, time entries, time entry record, absences, absence record, trainings, training record, jobs, job record, job applications, job application record, courses, course record, course progresses, course progress record, projects, project record, documents, document record                                                                                          |                                                                                    |
| `governance` |                | abuse reports, abuse report record, cases, case record, approval rules, approval rule record, business rules, business rule record, policies, policy record, certificates, certificate record, incidents, incident record, forms, form record, form answers, form answer record                                                                                                                               |                                                                                    |
| `technology` |                | markets, market record, metrics, metric record, source connections, source connection record, apps, app record, installed apps, installed app record, api keys, api key record, webhooks, webhook record, webhook deliveries, webhook delivery record, api requests, api request record, workflows, workflow record, workflow runs, workflow run record, sync runs, sync run record, releases, release record |                                                                                    |
| `explorer`   |                |                                                                                                                                                                                                                                                                                                                                                                                                               | record list, record breakdown, record progress, record countdown, record spotlight |

<!-- /areas -->
