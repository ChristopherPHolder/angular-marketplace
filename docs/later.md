# Later

What the plan has but we don't build for now, so that the demo gets finished. The first 1,600 libraries cover buying, orders, selling, accounts, messages, the studio and a small section for managers. Everything below fits into the same structure and needs no changes to it.

Nothing in the app depends on these parts. A market that names one of their widgets or pages just doesn't show it.

## How to pick one up

1. Remove `"later": true` from the area or domain in [`tools/map/map.json`](../tools/map/map.json). Start with the domains under "Needs first". If only some domains of an area should come back, mark the others.
2. Run `npm run map`. It checks the plan and says what is missing.
3. Say what its widgets show, in `tools/generate/areas/widgets/<area>.mjs`. [The generator](../tools/generate/README.md) explains how, and `listing.mjs` is a good example. Families, stores and texts work as in the areas that exist.
4. Run `npm run generate -- services/` (or another area or domain), then `npm run libraries`, which makes the app know the new libraries.
5. Add German and Spanish texts in `apps/marketplace/src/server/texts`. A test names those that are missing.
6. Place the new widgets and pages in the markets that should have them, in `apps/marketplace/src/server/markets`, and connect what waits for the area. The connections are listed below and come back into the plan by themselves.
7. Run `npx nx affected -t lint test build` and `npx nx test-browser marketplace`.

One domain after the other works best, each with a commit of its own.

## Where to start

- **`services`** and **`earnings`** add most to the demo: financing and transport on the page of a listing, and payouts for sellers.
- **`product`** is quick, because its widgets follow patterns that exist. The configuration of the products that would use them is kept.
- **`advertising`** needs `blocks/ads` to show anything.
- **`platform`** only makes sense with more than one client.

<!-- map -->

| Area                          | Domains | Pages | Widgets |
| ----------------------------- | ------: | ----: | ------: |
| [`earnings`](#earnings)       |       6 |    13 |       4 |
| [`advertising`](#advertising) |       6 |    11 |       6 |
| [`services`](#services)       |       8 |    18 |       9 |
| [`community`](#community)     |       5 |    12 |       5 |
| [`blocks`](#blocks)           |       6 |     0 |      19 |
| [`product`](#product)         |      12 |    15 |      41 |
| [`studio`](#studio)           |      11 |    26 |       6 |
| [`analytics`](#analytics)     |      11 |    23 |      10 |
| [`operations`](#operations)   |      11 |    23 |       5 |
| [`platform`](#platform)       |       8 |    17 |       8 |

## Earnings

Get paid and stay in the books. The whole area is left out.

| Domain          | Pages                             | Widgets      | Needs first  |
| --------------- | --------------------------------- | ------------ | ------------ |
| `balance`       | balance, transactions             | balance card |              |
| `payouts`       | payouts, payout, payout account   | next payout  | `balance`    |
| `fees`          | fees, fee calculator              | fee estimate |              |
| `statements`    | statements, statement             |              | `balance`    |
| `tax-reports`   | tax reports, tax details          |              | `statements` |
| `seller-credit` | seller credit, credit application | credit offer | `balance`    |

Works with `payment`, `payout`, `price`, `invoice`. These entities and their demo data exist.

Connections that wait for it:

- `operations/payment-admin` tells `earnings/payouts` about `payout.sent`
- `selling/overview` shows "next payout" from `earnings/payouts`
- `selling/editor` shows "fee estimate" from `earnings/fees`
- `earnings/payouts` starts `identity.confirm` in `account/access`

## Advertising

Pay to be seen. The whole area is left out.

| Domain      | Pages                                        | Widgets                               | Needs first            |
| ----------- | -------------------------------------------- | ------------------------------------- | ---------------------- |
| `campaigns` | ad campaigns, ad campaign, create a campaign | campaign status                       | `budgets`, `creatives` |
| `boosts`    | boost a listing                              | sponsored listings, sponsored sellers | `campaigns`            |
| `audiences` | audiences, audience                          |                                       |                        |
| `creatives` | ad creatives, creative editor                | ad preview                            |                        |
| `budgets`   | budgets                                      | budget left                           |                        |
| `reports`   | ad report, report builder                    | ad performance                        | `campaigns`            |

Works with `campaign`, `listing`, `media-asset`. These entities and their demo data exist.

Connections that wait for it:

- `selling/inventory` starts `boost.start` in `advertising/boosts`
- `advertising/budgets` tells `communication/inbox` about `campaign.budget-spent`
- `search/results` shows "sponsored listings" from `advertising/boosts`
- `selling/overview` shows "campaign status" from `advertising/campaigns`
- `advertising/reports` shows "ad contribution" from `insights/ad-impact`
- `insights/visibility` starts `boost.start` in `advertising/boosts`

## Services

Finance, insure, inspect and move it. The whole area is left out.

| Domain        | Pages                                               | Widgets                  | Needs first |
| ------------- | --------------------------------------------------- | ------------------------ | ----------- |
| `finance`     | finance calculator, finance application, my finance | monthly cost, prequalify |             |
| `insurance`   | insurance quote, compare cover, my policies         | insurance offer          |             |
| `inspections` | book an inspection, inspection report               | inspection offer         | `providers` |
| `transport`   | transport quote, book transport                     | transport estimate       | `providers` |
| `valuation`   | value my item, valuation                            | valuation teaser         |             |
| `paperwork`   | paperwork help, paperwork order                     | paperwork checklist      |             |
| `rentals`     | rentals, rental booking                             | rental offer             |             |
| `providers`   | provider directory, provider                        | provider card            |             |

Works with `price`, `quote`, `listing`, `booking`, `shipment`, `address`, `order`, `seller`, `review`. These entities and their demo data exist.

Connections that wait for it:

- `orders/handover` starts `insurance.quote` in `services/insurance`
- `purchase/checkout` starts `transport.quote` in `services/transport`
- `selling/editor` starts `valuation.start` in `services/valuation`
- `listing/details` shows "monthly cost" from `services/finance`
- `purchase/checkout` shows "insurance offer" from `services/insurance`
- `listing/details` shows "transport estimate" from `services/transport`
- `selling/editor` shows "valuation teaser" from `services/valuation`

## Community

Meet others with the same interest. The whole area is left out.

| Domain    | Pages                          | Widgets        | Needs first |
| --------- | ------------------------------ | -------------- | ----------- |
| `forums`  | forums, thread, start a thread | latest threads | `members`   |
| `groups`  | groups, group                  | group card     | `members`   |
| `stories` | stories, story, write a story  | story strip    | `members`   |
| `members` | member, member directory       | member card    |             |
| `experts` | ask an expert, expert          | expert answer  | `members`   |

Works with `conversation`, `user`, `guide`, `media-asset`, `question`. These entities and their demo data exist.

Connections that wait for it:

- `community/forums` starts `report.start` in `communication/abuse-reports`
- `discovery/landing` shows "story strip" from `community/stories`
- `listing/questions` shows "expert answer" from `community/experts`

## Blocks

Fill any page with ready-made sections. 6 of its 15 domains are left out, the others exist.

| Domain           | Pages | Widgets                                                     | Needs first |
| ---------------- | ----- | ----------------------------------------------------------- | ----------- |
| `ads`            |       | display ad, native ad, interstitial, video ad, shoppable ad |             |
| `questionnaires` |       | survey, poll, enquiry                                       |             |
| `places`         |       | store locator, branch card                                  |             |
| `feeds`          |       | activity feed, social feed, live stream                     |             |
| `numbers`        |       | figure row, chart block                                     |             |
| `shopfronts`     |       | shop header, about the shop, shop policies, shop hours      |             |

Works with `campaign`, `listing`, `guide`, `review`, `category`, `seller`, `collection`. These entities and their demo data exist.

Connections that wait for it:

- `discovery/landing` shows "display ad" from `blocks/ads`
- `search/results` shows "native ad" from `blocks/ads`
- `blocks/ads` starts `bag.add` in `purchase/bag`

## Product

Show, check and choose what a kind of product needs. 12 of its 25 domains are left out, the others exist.

| Domain         | Pages                                                 | Widgets                                                                  | Needs first |
| -------------- | ----------------------------------------------------- | ------------------------------------------------------------------------ | ----------- |
| `advice`       | find what suits me, my result                         | needs quiz, match score                                                  |             |
| `plans`        | compare plans                                         | plan comparison, licence picker, hire or buy                             |             |
| `requests`     | ask for a quote, compare quotes, my requests, request | quote request, sample request, document request, made to order, trade-in |             |
| `previews`     | try it in your room                                   | in your room, true to scale, try it on, before and after                 |             |
| `samples`      | sample viewer                                         | sample pages, listening samples, close-up, example gallery               |             |
| `places`       | place explorer                                        | what is nearby, route map, service area, where it comes from             |             |
| `measurements` |                                                       | measured curve, benchmark, what it saves                                 |             |
| `proof`        | certificate, ask for a check                          | certificate card, approval marks, expert opinion, licence check          |             |
| `people`       | person behind it                                      | person card, team list, qualifications                                   |             |
| `seasons`      |                                                       | month calendar, best period, due dates                                   |             |
| `progress`     | follow it                                             | goal progress, stage tracker, lead time                                  |             |
| `sets`         | my collection                                         | goes well with, substitutes, missing from my set                         |             |

Works with `listing`, `quote`. These entities and their demo data exist.

## Studio

Configure the markets. 11 of its 23 domains are left out, the others exist.

| Domain           | Pages                                                              | Widgets           | Needs first                 |
| ---------------- | ------------------------------------------------------------------ | ----------------- | --------------------------- |
| `content`        | guides, guide editor, banners                                      |                   | `media-library`             |
| `media-library`  | media, media details                                               | media picker      |                             |
| `broadcasts`     | broadcasts, create a broadcast                                     | broadcast status  | `audience-rules`            |
| `audience-rules` | audience rules, audience rule                                      |                   |                             |
| `experiments`    | experiments, experiment, feature flags                             | experiment result | `audience-rules`, `markets` |
| `selling-rules`  | ways to sell, fees and limits, sale steps                          |                   | `markets`                   |
| `search-tuning`  | ranking, synonyms                                                  | ranking preview   | `catalog`                   |
| `sources`        | connected sources, connect a source, source choice, field matching | source health     | `markets`                   |
| `imports`        | import runs, import run                                            | import status     | `sources`                   |
| `legal`          | terms by country, required notices                                 |                   | `markets`                   |
| `web-addresses`  | web addresses                                                      |                   | `markets`                   |

Works with `guide`, `media-asset`, `notification`, `user`, `market`, `price`, `listing`, `category`, `source-connection`. These entities and their demo data exist.

Connections that wait for it:

- `studio/broadcasts` tells `communication/announcements` about `market.announcement`
- `studio/search-tuning` shows "zero-result rate" from `analytics/search-quality`
- `studio/publishing` shows "source health" from `studio/sources`
- `studio/sources` tells `communication/inbox` about `source.failed`
- `studio/imports` tells `operations/moderation` about `import.finished`

## Analytics

Understand how the whole market is doing. 11 of its 13 domains are left out, the others exist.

| Domain               | Pages                                      | Widgets          | Needs first |
| -------------------- | ------------------------------------------ | ---------------- | ----------- |
| `acquisition`        | acquisition, acquisition channel           | channel chart    |             |
| `funnels`            | funnels, funnel                            | funnel chart     |             |
| `journeys`           | buyer journeys, journey                    | journey map      | `funnels`   |
| `search-quality`     | search quality, searches without results   | zero-result rate |             |
| `supply`             | supply and demand, category gaps           | supply gauge     |             |
| `cohorts`            | cohorts, segment                           | retention grid   |             |
| `seller-performance` | seller performance, compare sellers        | top sellers      | `sales`     |
| `widget-performance` | widget performance, compare layouts        | widget score     | `funnels`   |
| `service-quality`    | quality of service                         | complaint rate   |             |
| `dashboards`         | dashboards, dashboard, dashboard editor    | dashboard card   |             |
| `reports`            | reports, report builder, scheduled reports |                  |             |

Works with `metric`, `category`, `user`, `seller`, `market`, `claim`. These entities and their demo data exist.

Connections that wait for it:

- `studio/layouts` shows "widget score" from `analytics/widget-performance`
- `studio/search-tuning` shows "zero-result rate" from `analytics/search-quality`
- `operations/disputes` shows "complaint rate" from `analytics/service-quality`

## Operations

Keep the markets safe and running. 11 of its 14 domains are left out, the others exist.

| Domain               | Pages                                      | Widgets               | Needs first   |
| -------------------- | ------------------------------------------ | --------------------- | ------------- |
| `fraud`              | fraud alerts, fraud case                   | risk score            | `people`      |
| `support-desk`       | case queue, answer a case, reply templates | open cases            | `people`      |
| `people`             | people, person                             | person summary        |               |
| `roles`              | roles, role, access review                 |                       | `people`      |
| `support-access`     | request access to an account, access log   | support access banner | `people`      |
| `seller-admin`       | sellers, seller review                     |                       | `people`      |
| `order-admin`        | order lookup, order record                 |                       |               |
| `payment-admin`      | payment lookup, refunds to approve         |                       | `order-admin` |
| `verification-queue` | identity queue, identity review            |                       | `people`      |
| `audit`              | audit log                                  |                       | `people`      |
| `system`             | service status, background jobs            | health light          |               |

Works with `user`, `payment`, `case`, `conversation`, `seller`, `order`, `shipment`, `payout`, `market`. These entities and their demo data exist.

Connections that wait for it:

- `operations/payment-admin` tells `earnings/payouts` about `payout.sent`
- `communication/cases` tells `operations/support-desk` about `case.opened`
- `operations/support-desk` tells `communication/cases` about `case.answered`
- `account/verification` tells `operations/verification-queue` about `identity.submitted`
- `operations/verification-queue` tells `account/verification` about `identity.approved`
- `studio/publishing` tells `operations/audit` about `market.published`
- `operations/order-admin` shows "risk score" from `operations/fraud`
- `operations/roles` tells `operations/audit` about `role.changed`
- `operations/support-access` tells `communication/inbox` about `support-access.requested`
- `operations/support-access` tells `operations/audit` about `support-access.started`
- `studio/modules` tells `operations/audit` about `module.switched`

## Platform

Run the white label itself: clients, packages and releases. The whole area is left out.

| Domain           | Pages                             | Widgets           | Needs first              |
| ---------------- | --------------------------------- | ----------------- | ------------------------ |
| `clients`        | clients, client, set up a client  | client status     | `blueprints`, `packages` |
| `packages`       | packages, package                 | package usage     |                          |
| `blueprints`     | blueprints, blueprint editor      | blueprint card    |                          |
| `source-catalog` | available sources, source details | source popularity |                          |
| `releases`       | releases, upgrade check           | release notice    |                          |
| `usage`          | usage by client, limits           | usage meter       |                          |
| `billing`        | client bills, client bill         | open bills        | `usage`, `packages`      |
| `incidents`      | incidents, incident               | incident notice   |                          |

Works with `client`, `market`, `source-connection`, `metric`, `invoice`. These entities and their demo data exist.

<!-- /map -->
