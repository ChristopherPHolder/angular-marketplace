# White label

This app is meant to be sold to many clients, each running their own marketplaces on it. This page says what a client can change without a release, where their data comes from, and what stays fixed.

## Who is who

```mermaid
flowchart LR
  platform["<b>Platform</b><br/>us: runs the software"] --> c1["<b>Client</b><br/>a car dealer group"] & c2["<b>Client</b><br/>a publisher"]
  c1 --> m1["<b>Market</b><br/>cars, Spain"] & m2["<b>Market</b><br/>motorbikes, Italy"]
  c2 --> m3["<b>Market</b><br/>everything, Germany"]
  m3 --> s1["Sellers"] & b1["Buyers"]
```

- A **client** pays for the platform and can run several markets.
- A **market** is one website with its own look, rules and data.
- Buying and selling are things people _do_, not kinds of user. The same person can do both, with one account.

Clients never see each other's data. The backend adds the client and market to every request from the session and the web address, never from something the browser sends.

## What can be changed

|               | What                                              | Where in the studio                        |
| ------------- | ------------------------------------------------- | ------------------------------------------ |
| **Look**      | Colors, fonts, spacing, logo                      | themes                                     |
| **Words**     | Every text, in every language                     | texts, content, legal                      |
| **Structure** | Menus, page layouts, which features exist         | navigation, layouts, modules               |
| **Behavior**  | What happens on a click, a swipe or while loading | interactions, presets                      |
| **Business**  | What is sold, how it is sold, fees, roles         | catalog, selling-rules, notification-rules |
| **Data**      | Where each kind of data comes from                | sources, imports                           |

The English text in the code is the key of its translation. German and Spanish are in `libs/server/texts/src/lib`, with a file for each area and `shared.ts` for what more than one of them says. A test there names every text that buyers or sellers can read and that has no translation yet. The tools for running a market (`studio`, `operations`, `analytics` and `platform`), the settings of widgets and fields, and the list of demo markets stay English in this demo.

A page carries only the texts it shows. The browser loads the rest of the language once the page works, and the next page waits for it.

Settings are applied in layers, and a later one wins:

```mermaid
flowchart LR
  defaults["<b>Defaults</b><br/>a working marketplace"] --> blueprint["<b>Blueprint</b><br/>vehicles, animals,<br/>rentals"] --> client["<b>Client</b><br/>brand and contracts"] --> market["<b>Market</b><br/>country and language"] --> test["<b>Experiment</b><br/>half the visitors"]
```

A new client starts from a blueprint and changes only what is different. Changes are drafted, previewed, published as a version, and can be rolled back.

### A new market

Somebody who runs markets makes one on the start page or in the studio, under _Markets_: a name, an address, a language, the money it counts in, a preset to look like and a market to do business like.

It is there at once, and **closed**: the list of markets leaves it out, and its pages and its data answer "not found" to everybody who doesn't run markets. So it can be wrong for as long as it takes.

Then the studio leads through it, one decision after the other. Each step is a page the studio has anyway, with the market next to it as visitors will see it:

| Step                     | Where                  |
| ------------------------ | ---------------------- |
| Name, language and money | `studio/markets`       |
| How it feels             | `studio/presets`       |
| Colors and letters       | `studio/themes`        |
| What it sells            | `studio/catalog`       |
| How it sells             | `studio/selling-rules` |
| What it can do           | `studio/modules`       |
| The menu                 | `studio/navigation`    |
| Its pages                | `studio/layouts`       |
| Its words                | `studio/texts`         |

`studio/markets/set-up` shows all of them, which ones differ from what the market started as, and the whole market in a frame. _Open the market_ publishes everything that was set up and lets everybody in. What nobody could read, such as grey on grey, keeps it closed. An open market doesn't close again: from then on changes are drafts, as in every other market.

The steps are a list in [`set-up-steps.ts`](../libs/studio/markets/data-access/src/lib/set-up-steps.ts). A page of the studio that edits the draft shows where it is on the way by itself.

#### Let an agent do it

Any agent that speaks the [Model Context Protocol](https://modelcontextprotocol.io) can make the same decisions with you, and do everything else you could do in the app. It needs nothing but the address:

```sh
claude mcp add --transport http marketplace https://marketplace.example/api/mcp
```

In Claude Code, `/mcp` then opens our page `/connect`. Sign in, say yes, and tell the agent what you want: _Set up a market for old wooden boats with me._

The apps of Claude and ChatGPT need an address on the internet, over https:

- **Claude**: open the connectors directory, choose _Add_ and _Add custom connector_, and enter the address. It is then on your phone too.
- **ChatGPT**: open [ChatGPT Plugins](https://chatgpt.com/plugins), choose the plus and _Add custom MCP server_, and enter the address. Your workspace may have to allow it.

| Tool                           | What it does                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------- |
| `list_markets`, `list_presets` | What there is, and what a new market can look like                               |
| `create_market`                | Starts one, closed                                                               |
| `get_market`                   | How far it is, what is wrong with it, any of its sections, and where to see it   |
| `describe_section`             | What a section may hold, as JSON Schema                                          |
| `edit_market`, `change_market` | Changes single values of the draft, or whole sections                            |
| `publish_market`               | Publishes the draft and opens a closed market. Agents are told to ask you before |
| `find_actions`                 | Everything else you may do: numbers, orders, listings, claims, messages, reviews |
| `describe_action`              | What one of them takes                                                           |
| `read_action`                  | Runs one that only reads                                                         |
| `run_action`                   | Runs one that changes something, at once and for real                            |
| `add_picture`                  | Brings a photo here, from the chat, the web or a page where you drop it          |

Every answer about a market has the `page` where you see the draft. Keep it open: it follows what the agent does. The agent has your permissions and nothing more, for seven days. End it under _Account → Where you are signed in_. [Decision 37](decisions/0037-agents-do-everything.md) says why it works like this.

**Exercises for a child.** In a market with the module `learning/exercises`, such as the demo market Learnwright, show your agent a photo and say: "Make exercises about this for my child for today, in Learnwright. Seven years old, about 15 minutes." It answers with a link that plays them on any device, without an account. Under _Exercises_ you see all tasks with their answers, and how it went. The agent sees that too, so ask it for tomorrow's. [Decision 38](decisions/0038-exercises-from-an-agent.md) says what is kept.

**An agent in your browser** needs no address. In a browser with [WebMCP](https://webmachinelearning.github.io/webmcp/), every page offers it the same tools as soon as you are signed in, and `open_page`. The browser asks you before one of them does something for real. In the studio it has four more: `read_market`, `try_changes`, `save_changes` and `show_step`. With them it tries a change in your window only, so you see it in the preview and can take it back. WebMCP is a draft: Chrome has it in an origin trial, or behind `chrome://flags/#enable-webmcp-testing`.

### The look of one market

Colors and fonts are in `theme`. What people recognize a market by is in `identity`:

| In `identity`                         | What it does                                                                                                                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logo`, `logoSize`                    | A picture instead of the name, on the market's own server, and its size in pixels, so nothing beside it moves when it arrives                                          |
| `phone`, `email`, `place`, `profiles` | How to reach it, in the footer. `header.profiles` shows the profiles at the top too                                                                                    |
| `header`                              | Without a search field (`search: false`), with an account to open (`signUp`), and one button for what the market wants most (`action`)                                 |
| `footer`                              | A text, columns of links and widgets, such as the newest listings                                                                                                      |
| `entrance`                            | A `picture` behind the pages to sign in, and `tabs` between signing in and opening an account                                                                          |
| `languages`                           | The ones to choose from. With one, there is no choice                                                                                                                  |
| `fonts`                               | Files for the fonts the theme names. A file that isn’t here for the first drawing is for the next page: a font of the device stands in, as wide as it with a `standIn` |

A section of a page can have a `look`: a ground across the window (`soft`, `tinted`, `strong` or a `picture`), a badge, a title, a text and a link. With `replaces`, a page shows the market's own sections in a slot instead of what the page brings itself. One of them has to say what the page is about.

`identity`, `look` and `replaces` have no page in the studio yet. They are in the market file.

### How its pages are sent

`rendering` says whether the server draws the pages of a market (`server`), sends them in parts (`streaming`) and keeps the parts that are the same for everybody (`cache`), and how much of the pages behind its links is loaded before a click (`ahead`). [Rendering](rendering.md) says what each gains and costs. It has no page in the studio yet either.

## Modules: switching features off

Every domain is a module. Some are always on; a market chooses the rest, within what the client's package includes.

Switching one off removes its routes, menu links, widgets and actions together. Nothing else breaks, because modules reach each other through widgets and actions, which are skipped when missing. Where a module does need another one directly, the studio switches both.

`npm run map` checks that nothing that is always on needs something that can be off.

<!-- map -->

776 of the 854 domains can be switched off:

| Area               | Always on                                       | Can be switched off                                                                                                                                                                                                                                                                                                                                    |
| ------------------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `discovery`        | landing                                         | categories, collections, recommendations, guides, saved, compare, deals, trends (needs categories), events                                                                                                                                                                                                                                             |
| `search`           | results, query, filters                         | map-search, photo-search, voice-search, chat-search, guided-search, number-search, saved-searches, wanted                                                                                                                                                                                                                                              |
| `listing`          | details, sellers, media                         | history, questions, reviews, pricing, viewings (needs availability), condition, availability, variants (needs availability), location                                                                                                                                                                                                                  |
| `purchase`         |                                                 | bag, offers, auctions, checkout (needs payments, taxes), payments, vouchers, gift-cards (needs payments), reservations (needs payments), subscriptions (needs payments), escrow (needs payments), contracts, taxes                                                                                                                                     |
| `orders`           |                                                 | overview, protection, history, delivery, returns, refunds, claims, cancellations (needs history), invoices, handover (needs history), warranties                                                                                                                                                                                                       |
| `selling`          |                                                 | overview (needs sales, inventory, offers-received, returns-received), onboarding, editor (needs inventory), inventory, sales, repricing (needs sales), promotions (needs inventory), shopfront (needs inventory), reputation, shipping (needs sales), returns-received (needs sales), offers-received (needs inventory), team, plans (needs inventory) |
| `insights`         |                                                 | summary (needs visibility, traffic, revenue), visibility, search-terms (needs visibility), traffic, engagement, conversion (needs traffic), revenue, customers, benchmarks (needs visibility, revenue), ad-impact (needs visibility, conversion), forecasts (needs revenue), alerts (needs visibility, traffic), exports                               |
| `earnings`         |                                                 | balance, payouts (needs balance), fees, statements (needs balance), tax-reports (needs statements), seller-credit (needs balance)                                                                                                                                                                                                                      |
| `advertising`      |                                                 | campaigns (needs budgets, creatives), boosts (needs campaigns), creatives, budgets, reports (needs campaigns)                                                                                                                                                                                                                                          |
| `services`         |                                                 | overview, finance (needs overview), insurance (needs overview), inspections (needs overview), transport (needs overview), valuation (needs overview), paperwork (needs overview), rentals                                                                                                                                                              |
| `account`          | access, profile, security, privacy, preferences | addresses, loyalty, verification, organizations, referrals (needs loyalty)                                                                                                                                                                                                                                                                             |
| `communication`    | inbox                                           | messages, announcements, help, cases (needs help), assistant (needs help, cases), abuse-reports, feedback                                                                                                                                                                                                                                              |
| `community`        |                                                 | forums (needs members), groups (needs members), stories (needs members), members, experts (needs members)                                                                                                                                                                                                                                              |
| `blocks`           |                                                 | banners, heroes, listings, showcases, ads, media, social-proof, text, calls-to-action, questionnaires, places, feeds, numbers, shopfronts, notices                                                                                                                                                                                                     |
| `product`          |                                                 | facts, labels, records, scales, checklists, compatibility, sizes, calculators, advice, configurator, plans, bookings, requests, drawings, seating, previews, samples, places, measurements, proof, people, seasons, guidance, progress, sets                                                                                                           |
| `warehouse`        |                                                 | today, receiving (needs stock), places, stock (needs places), movements (needs stock), picking (needs stock), packing, dispatch (needs packing), stocktaking (needs places, stock), returned-goods (needs stock)                                                                                                                                       |
| `fleet`            |                                                 | today, routes (needs drivers, vehicles), my-tour, drivers, vehicles, maintenance (needs vehicles), delivery-areas, time-windows (needs delivery-areas), failed-deliveries (needs routes), costs                                                                                                                                                        |
| `stores`           |                                                 | today, directory, counter (needs tills), tills (needs directory), pickup-desk, counter-returns (needs tills), store-stock (needs directory), appointments, price-tags, comparison (needs directory)                                                                                                                                                    |
| `purchasing`       |                                                 | today, suppliers, supplier-prices (needs suppliers), purchase-orders (needs suppliers), reordering (needs purchase-orders), approvals (needs purchase-orders), supplier-bills (needs purchase-orders), complaints (needs suppliers), agreements (needs suppliers), supplier-quality (needs suppliers)                                                  |
| `product-data`     |                                                 | today, items, missing-details (needs items), translations (needs items), pictures (needs items), item-groups (needs items), related-items (needs items), approvals (needs items), duplicates (needs items), outlets (needs items)                                                                                                                      |
| `customers`        |                                                 | today, timelines, segments, follow-ups (needs timelines), calls (needs timelines), win-back (needs segments), key-accounts, goodwill (needs timelines), portfolios (needs timelines), letters (needs timelines)                                                                                                                                        |
| `finance`          |                                                 | today, ledger (needs accounts), accounts, bank-matching (needs ledger), receivables, reminders (needs receivables), payables (needs ledger), month-end (needs ledger), tax-returns (needs ledger), budgets                                                                                                                                             |
| `business`         |                                                 | today, requisitions (needs cost-centers), approvals (needs requisitions), team-budgets (needs cost-centers), order-lists, quick-order, agreed-prices, cost-centers, spending (needs cost-centers)                                                                                                                                                      |
| `compliance`       |                                                 | today, recalls, privacy-requests, records, retention (needs records), product-safety (needs records), name-checks, data-incidents, policies, audits (needs records)                                                                                                                                                                                    |
| `staff`            |                                                 | today, shifts, swaps (needs shifts), time-clock (needs shifts), absences, training, tasks, handbook, colleagues (needs shifts), first-days (needs tasks)                                                                                                                                                                                               |
| `repairs`          |                                                 | today, intake, grading (needs intake), jobs, estimates (needs jobs), spare-parts (needs jobs), final-checks (needs jobs), resale (needs grading), trade-in, recycling (needs grading)                                                                                                                                                                  |
| `saleroom`         |                                                 | today, sales, consignments, lots (needs sales, consignments), catalogs (needs sales), bidders, live (needs lots, bidders), absentee-bids (needs lots, bidders), settlement (needs lots), unsold (needs lots)                                                                                                                                           |
| `content`          |                                                 | home, articles, page-builder (needs articles), pages, emails (needs media), forms, surveys (needs forms), media, social-posts (needs media), calendar, approvals (needs articles), translation-desk (needs articles), search-engines (needs articles), content-types (needs forms), print (needs media)                                                |
| `marketing`        |                                                 | plan, campaigns, landing-pages (needs campaigns), newsletters (needs campaigns), customer-journeys (needs campaigns), coupons, contests, launches, partners, creators (needs partners), recommendations, spin-and-win, price-comparison, brand-kit                                                                                                     |
| `company-site`     |                                                 | home, about (needs home), press (needs home), careers (needs home), applications (needs careers, home), investors (needs home), responsibility (needs home), product-tour (needs home), pricing (needs home), customers-stories (needs home), partners (needs home), trust (needs home), locations (needs home), contact (needs home)                  |
| `developers`       |                                                 | home, docs, api-explorer, api-keys, webhooks, request-log, my-apps, app-store, installed-apps (needs app-store), app-review, sandbox, widgets-for-websites                                                                                                                                                                                             |
| `automation`       |                                                 | home (needs workflows), workflows, templates (needs workflows), runs (needs workflows), approvals (needs workflows), schedules (needs workflows), decision-tables (needs workflows), connectors, data-flows (needs connectors, workflows), robots (needs workflows)                                                                                    |
| `learning`         |                                                 | home, catalog, lessons (needs catalog), exercises (needs lessons), exams (needs lessons), certificates, paths (needs catalog), webinars, course-editor (needs catalog), groups                                                                                                                                                                         |
| `documents`        |                                                 | home, library, contracts (needs library), clauses, templates (needs clauses), signing (needs library), negotiation (needs contracts), data-rooms (needs library), scanning (needs library), labels                                                                                                                                                     |
| `live`             |                                                 | home, shows, room, replays, planning, control-room (needs planning), audience, moderation, results, hosts                                                                                                                                                                                                                                              |
| `venues`           |                                                 | home, events, halls, price-plans (needs halls, events), holds (needs halls, events), guest-lists (needs events), box-office (needs halls, events), entry (needs events), programs (needs events), speakers (needs events), crew (needs events), exhibitors (needs halls), seasons (needs events), resale (needs events)                                |
| `studio`           | all                                             |                                                                                                                                                                                                                                                                                                                                                        |
| `analytics`        | all                                             |                                                                                                                                                                                                                                                                                                                                                        |
| `operations`       | all                                             |                                                                                                                                                                                                                                                                                                                                                        |
| `platform`         | all                                             |                                                                                                                                                                                                                                                                                                                                                        |
| `procurement`      |                                                 | home, guided-buying, punchout, hosted-catalogs, purchase-lists, blanket-orders, goods-receipt, invoice-matching, purchase-cards, delivery-points, buyer-intake, savings                                                                                                                                                                                |
| `sourcing`         |                                                 | home, requests-for-information, requests-for-proposal, reverse-auctions, supplier-discovery, qualification, scorecards, awards, category-plans, supplier-portal, supplier-changes, spend-analysis                                                                                                                                                      |
| `organization`     |                                                 | home, units, members, roles, approval-rules, spending-limits, delegations, payment-terms, tax-exemptions, account-contacts, standing-instructions, account-documents                                                                                                                                                                                   |
| `contract-pricing` |                                                 | home, tiers, customer-prices, catalogs, discount-agreements, rebates, price-floors, price-changes, currencies, cost-inputs, competitor-watch, promotion-budgets                                                                                                                                                                                        |
| `quoting`          |                                                 | home, configurator, templates, negotiations, deal-desk, bundles, opportunities, territories, quotas, incentives, renewals, order-conversion                                                                                                                                                                                                            |
| `recurring`        |                                                 | home, plans, usage, billing-runs, dunning, delivery-schedules, boxes, retention, entitlements, trials, memberships, revenue-schedules                                                                                                                                                                                                                  |
| `seller-success`   |                                                 | home, account-health, service-levels, policy-center, verification, permits, listing-quality, growth-advisor, academy, holidays, seller-support, fee-estimator                                                                                                                                                                                          |
| `catalog-ops`      |                                                 | home, feeds, matching, offers, variants, attribute-mapping, media-intake, content-enrichment, identifiers, brand-registry, lifecycle, validation-rules                                                                                                                                                                                                 |
| `wholesale`        |                                                 | home, dealers, applications, line-sheets, order-grids, allocations, pre-season, stock-orders, consigned-stock, territory-rules, marketing-support, dealer-finance                                                                                                                                                                                      |
| `trust-safety`     |                                                 | home, notices, statements-of-reasons, appeals, trader-checks, listing-screening, counterfeits, product-recalls, account-risk, review-integrity, transparency, policy-lab                                                                                                                                                                               |
| `commissions`      |                                                 | home, schedules, seller-plans, listing-fees, incentive-offers, seller-invoices, payout-runs, reserves-holds, reconciliation, tax-collection, negotiated-terms, revenue-planning                                                                                                                                                                        |
| `seller-relations` |                                                 | home, recruitment, onboarding-program, applications-review, account-reviews, assortment-gaps, announcements-desk, seller-tiers, interventions, seller-surveys, managed-services, expansion                                                                                                                                                             |
| `integrations`     |                                                 | home, connector-catalog, sync-jobs, field-mappings, error-queue, erp, edi, files, events-stream, api-usage, environments, monitoring                                                                                                                                                                                                                   |
| `identity`         |                                                 | home, single-sign-on, provisioning, role-catalog, access-requests, access-reviews, separation-of-duties, sessions, authentication-policy, service-accounts, delegated-admin, activity-trail                                                                                                                                                            |
| `reporting`        |                                                 | home, builder, dashboards-studio, schedules, data-exports, data-sources, metric-definitions, targets, alerts-on-data, commentary, statements-pack, access-to-data                                                                                                                                                                                      |
| `personalization`  |                                                 | home, audiences, signals, content-targeting, recommendation-models, affinities, journeys-onsite, triggered-messages, consent-preferences, a-b-tests, personal-offers, profiles                                                                                                                                                                         |
| `merchandising`    |                                                 | home, category-curation, ranking-rules, synonyms, collections-planning, assortment, visual, slots, cross-sell, labels-badges, brand-stores, launch-control                                                                                                                                                                                             |
| `rules-engine`     |                                                 | home, fact-models, simulation, rule-approvals, rule-releases, eligibility, fees-rules, limits, routing-rules, notifications-logic, rule-library, decision-log                                                                                                                                                                                          |
| `rewards`          |                                                 | home, earning-rules, catalog-of-rewards, redemptions, tiers-program, challenges, referral-program, partner-rewards, store-credit, gift-programs, birthdays, program-terms                                                                                                                                                                              |
| `fulfilment`       |                                                 | home, sourcing-rules, nodes, availability-promise, splits, backorders, preorders, store-fulfilment, dropship, exceptions, pickup-network, peak-readiness                                                                                                                                                                                               |
| `returns-center`   |                                                 | home, policies, reasons, labels, receiving, inspection, refund-decisions, exchanges, disposition, vendor-returns, abuse-screening, drop-off                                                                                                                                                                                                            |
| `shipping-desk`    |                                                 | home, carriers, rate-cards, checkout-options, zones, packaging, tracking, carrier-claims, freight, freight-audit, pickups, customs-papers                                                                                                                                                                                                              |
| `cross-border`     |                                                 | home, duties, commodity-codes, restrictions, import-taxes, translations, local-payments, brokers, trade-agreements, sizing-localization, local-rules, exchange-risk                                                                                                                                                                                    |
| `insurance`        |                                                 | home, products, quotes, underwriting, claims-handling, assessors, premiums, renewals-desk, insurer-partners, fraud-screening, certificates-of-cover, reserves                                                                                                                                                                                          |
| `rentals`          |                                                 | home, fleet-of-assets, rate-plans, availability-calendar, handovers, damage, deposits, late-returns, renter-checks, delivery-runs, long-term, asset-returns                                                                                                                                                                                            |
| `helpdesk`         |                                                 | home, queues, agents, sla, macros, knowledge, calls, live-chat, satisfaction, escalations, problem-records, desk-settings                                                                                                                                                                                                                              |
| `projects`         |                                                 | home, boards, milestones, resources, time-on-projects, risks, change-requests, project-budgets, meetings, templates, vendors-on-projects, lessons                                                                                                                                                                                                      |
| `planning`         |                                                 | home, demand, supply, inventory-targets, open-to-buy, markdowns, new-products, capacity, scenarios, supplier-collaboration, lead-times, allocation-planning                                                                                                                                                                                            |
| `facilities`       |                                                 | home, equipment, preventive, contractors, spaces, energy, safety-walks, keys-and-badges, visitors-log, cleaning, spare-supplies, building-incidents                                                                                                                                                                                                    |
| `quality`          |                                                 | home, inspection-plans, incoming, nonconformities, corrective-actions, audits-supplier, lab-tests, standards, complaint-analysis, batch-tracing, authentication-lab, photo-standards                                                                                                                                                                   |
| `sustainability`   |                                                 | home, emissions, product-footprint, green-claims, packaging-footprint, circular, supplier-footprint, offsets, low-impact-delivery, repairability, waste, disclosures                                                                                                                                                                                   |
| `treasury`         |                                                 | home, cash-forecast, payment-approvals, credit-risk, collections-agency, chargebacks, payment-providers, loans, guarantees, currency-conversion, fraud-payments, period-close                                                                                                                                                                          |
| `field-service`    |                                                 | home, dispatch, technicians, service-catalog, site-surveys, installation-jobs, parts-on-van, service-contracts, quotes-on-site, visit-payments, customer-ratings, remote-help                                                                                                                                                                          |
| `records`          | all                                             |                                                                                                                                                                                                                                                                                                                                                        |

<!-- /map -->

## Sources: where the data comes from

Each kind of data has a **contract**: an interface that says what the app needs, in the app's own terms. A **source** fulfils it for one outside system. The rest of the app never learns which one answered.

```mermaid
flowchart LR
  subgraph browser["Browser"]
    page["Pages and widgets"] --> data["entities/listing/<br/>data-access"]
  end
  subgraph server["Our server"]
    router["<b>core/sources</b><br/>who answers this?"]
    router --> demo["sources/demo/<br/>listing"] & shop["sources/commerce-platform/<br/>listing"] & feed["sources/dealer-feed/<br/>listing"]
  end
  data -->|"one API"| router
  shop --> s[("A shop system")]
  feed --> f[("A nightly file")]
  contract["<b>entities/listing/contract</b>"] -. "both sides follow it" .- data & router
```

Our server is a **backend for frontend**: the one backend the app knows. It is the same server that renders the pages, written with [Effect](decisions/0033-effect.md). Its parts are in `libs/server`, and the app puts them together.

| It does                                               | It doesn't                                                        |
| ----------------------------------------------------- | ----------------------------------------------------------------- |
| Keep the session and the secret keys                  | Hold business rules, such as who may refund an order              |
| Pick the source, translate and combine answers        | Own data. Listings, bags and orders live in the systems behind it |
| Cache, set time limits and cope when a source is down | Trust anything the browser says about who it is                   |

The systems behind it make the decisions. For whatever a client has no system for, such as offers or messages, that is a backend of our own. It plugs in as a source like any other, and in the demo the `demo` source plays that part.

Sources run **on our server only**. They need secret keys, and a browser can't keep a secret. The browser always talks to one API: ours.

Writing a source for an outside system takes little: `providerSource()` and `ProviderRecords` in `core/sources/util` do the paging, the retries and the ids. A source says how its things translate to ours and back. Each one answers from memory until it gets a key: its `StandIn`, from `sources/made-up/stand-in`, plays the system.

A market says who answers for what. The first match wins:

```json
{
  "sources": {
    "listing": [{ "for": { "category": "new-cars" }, "use": "commerce-platform" }, { "for": { "category": "used-cars" }, "use": "dealer-feed" }, { "use": "demo" }],
    "payment": [{ "for": { "country": "ES" }, "use": "payment-provider" }]
  }
}
```

`for` only knows a short, fixed list of fields, such as category and country. It isn't a rule language.

### Mixing sources

```mermaid
sequenceDiagram
  participant Page as search/results
  participant Sources as core/sources
  participant Index as Search index
  participant Feed as dealer-feed
  participant Shop as commerce-platform
  Note over Index: Filled in advance from every source
  Page->>Sources: used and new cars under 50,000
  Sources->>Index: search
  Index-->>Sources: 24 ids, ranked together
  Sources->>Feed: details of 15
  Sources->>Shop: details of 9
  Shop--xSources: no answer in time
  Sources-->>Page: 24 results, 9 from the last known copy
```

| Problem                           | Rule                                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Two sources use the same id       | Ids include the source: `dealer-feed:812`                                                              |
| Searching several sources at once | Not done live. Rankings from different systems can't be merged fairly, so every source feeds one index |
| Who may change a thing            | The source it came from. The others only read                                                          |
| A bag with items from two sources | One payment for the buyer, one order per source                                                        |
| A source can't do something       | It says so in its contract, for example "no reservations", and the button isn't shown                  |
| A source is down                  | The page still loads, with the last known data or without that widget                                  |
| A source has other field names    | Matched in the studio, and turned into our terms inside the source                                     |

The sources in the plan. The systems named are examples; none is connected.

<!-- sources -->

| Source                | Stands for                                                   | Provides                                                           |
| --------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------ |
| `demo`                | Made-up data, so everything runs without an account anywhere | everything                                                         |
| `commerce-platform`   | A shop system, such as Shopify                               | listing, category, collection, media-asset, order, promotion, user |
| `dealer-feed`         | A file a dealer uploads every night                          | listing, seller, media-asset                                       |
| `partner-marketplace` | Another marketplace's API                                    | listing, seller, category, offer, conversation                     |
| `payment-provider`    | Card payments and payouts, such as Stripe or Adyen           | payment, payout, invoice, claim                                    |
| `shipping-provider`   | Parcel and freight carriers                                  | shipment, quote                                                    |
| `finance-provider`    | Loans and insurance                                          | quote, payout                                                      |
| `search-engine`       | A hosted search index, such as Algolia                       | search                                                             |
| `identity-provider`   | Sign-in for companies and social accounts                    | user, authentication                                               |
| `map-provider`        | Maps and addresses                                           | address, maps                                                      |
| `media-host`          | Image and video storage                                      | media-asset, media                                                 |
| `message-provider`    | Email, text messages and mobile push                         | notifications                                                      |
| `content-system`      | A content editor outside the studio                          | guide, collection, localization                                    |
| `review-provider`     | Verified reviews                                             | review, question                                                   |
| `support-tool`        | A help desk                                                  | case, conversation                                                 |
| `data-warehouse`      | Numbers for insights and analytics                           | metric                                                             |

<!-- /sources -->

Every source has to pass the same tests for its contract, so adding one means writing an adapter and running them.

## Ways to sell

Buying now, making an offer, bidding, reserving with a deposit and renting are different **processes**. Each has its own steps. A market chooses which to use and sets their options, such as "a deposit of 10%, held for 48 hours".

```mermaid
flowchart LR
  offer["Offer"] --> accepted["Accepted"] --> deposit["Deposit paid"] --> viewing["Viewing"] --> paid["Paid in full"] --> handover["Handover"]
  offer --> declined["Declined"]
  accepted -->|"48 hours"| expired["Expired"]
```

What a seller is asked fits the goods: `selling.asks` leaves out how many there are (`quantity`), sizes and colours (`versions`) or where it is sent (`shipping`).

Who may sell is a choice too. Somebody looks at every new shop, unless `selling.shops.review` is `false`: then a shop is open at once. With `withAccount` as well, every new account comes with one, so whoever opens an account can put something up right away. That suits a market of small ads, and nobody has looked at what is in it.

Getting in has a few choices as well, in `rules` below `account/access`:

```json
"rules": {
  "account/access": {
    "rememberDays": 14,
    "termsAt": "content/pages/page/terms",
    "asksForNews": true
  }
}
```

- `rememberDays` adds "Remember me" to the sign-in form. Ticked, somebody stays signed in that long. Otherwise it ends with the browser, or after the usual time. The server decides, whatever a browser asks for.
- `termsAt` is the page behind "I agree to the terms". A text of your own says in brackets what to click on: `"I agree to the [terms]": "I accept all [rules]"`.
- `asksForNews` adds a box for news by e-mail. The answer goes to the person's own notification settings, where they can take it back. Nobody gets any without it.

Every process pays through the same checkout, which is told what is being paid for. A market without a bag can still take a deposit or settle an auction.

The backend owns the state. `core/processes` shows the current step and what this person can do next.

## What stays fixed

"Everything is configurable" is where white-label products go wrong: configuration turns into a programming language without tests. So these stay in code:

- **The steps of a process.** Clients pick and tune processes; they don't draw their own.
- **Permission checks.** Configuration can only hide more.
- **How a widget works inside.** Clients choose, place and set options.
- **Accessibility and security.** A theme with unreadable contrast can't be published.

When a client really needs something new, it becomes a widget, a source or a process, built and tested like the others. If only one client may have it, it goes in `libs/extensions/<client>` under the same rules.

## Still open

- **Who the seller is by law**, and who handles tax. It differs per country and changes checkout, invoices and payouts.
- **Moving a live market to another source.** Orders in progress have to finish on the old one.
- **Upgrades.** A new version must understand every client's older configuration, so it needs migrations and a check before release.
- **Separate installations.** Some clients will ask for their own database or their own copy of the app.

## Sources for this page

- [Ports and adapters](https://alistair.cockburn.us/hexagonal-architecture), Alistair Cockburn: the contract and source split
- [Alokai's unified data layer](https://docs.alokai.com/unified-data-layer): one data model and one set of methods over many shop systems
- [Medusa's payment providers](https://docs.medusajs.com/resources/commerce-modules/payment/payment-provider): replaceable providers behind one module
- [Sharetribe's transaction processes](https://www.sharetribe.com/docs/concepts/transactions/transaction-process/): a process per way of selling
- [Anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer), Microsoft: translating at the edge
- [Merging search results](https://patents.google.com/patent/US6728704): why rankings from several systems are hard to combine
