# Sign-in and permissions

Two questions, kept apart:

- **Authentication:** who is this?
- **Permission:** may they see or do this?

**The backend decides both, on every request.** Anyone can change the code running in their own browser, so what the app does is only for convenience: it hides what won't work and avoids downloading it.

## Who owns what

```mermaid
flowchart TB
  account["<b>account</b><br/>access: sign-in and register pages<br/>security: passwords, passkeys, sessions<br/>organizations: companies and members"]
  roles["<b>selling/team</b> and <b>operations/roles</b><br/>pages where roles are given"]
  others["<b>Every other area</b><br/>asks: may I?"]
  subgraph core["Core"]
    authentication["<b>core/authentication</b><br/>signs in and out,<br/>confirms it's you"]
    permissions["<b>core/permissions</b><br/>answers yes or no"]
    session["<b>core/session</b><br/>who is signed in, and<br/>for which company"]
    api["<b>core/api</b><br/>requests, 401 and 403"]
  end
  backend[("Backend<br/>makes every real decision")]
  account --> authentication --> session
  roles --> permissions
  others --> permissions --> session --> api --> backend
```

The boundaries, checked by `npm run map`:

- Only `account` may import `core/authentication`. No other area can sign anyone in or out, or handle a password.
- Pages belong to areas and mechanisms to the core. The core has no sign-in page and knows no role.
- Other areas start the `sign-in.start` action instead of importing `account`.

## Signing in

The browser never holds an access token. It holds a session cookie that scripts can't read, and our server keeps the tokens. The standard calls this a backend for frontend.

```mermaid
sequenceDiagram
  actor Visitor
  participant App as App in the browser
  participant Server as Our server
  participant Identity as Identity provider
  Visitor->>App: clicks "Make an offer"
  App->>App: core/actions: this needs a signed-in user
  App->>Server: account/access sends the sign-in
  Server->>Identity: checks it
  Identity-->>Server: tokens
  Server-->>App: session cookie, plus user and permissions
  App->>App: continues with the offer
```

- **Forged requests:** the cookie is `Secure`, `HttpOnly` and `SameSite`, and `core/api` adds Angular's request-forgery header.
- **Going back:** after signing in, people return to where they were. Only paths on this site are followed.
- **Sensitive steps:** changing a password or a payout account asks people to confirm it's them, even when signed in.
- **Signing out:** closes the session on the server, and clears what the browser stored in every open tab.

## Permissions

The app asks about **permissions, never roles**. A role such as "warehouse" is a named set of permissions that a company or market can change. Code that asks for a role breaks when it does.

```ts
permissions.can('selling.sales.manage');
permissions.can('refund', order);
```

| Kind            | Answers                            | Example                 |
| --------------- | ---------------------------------- | ----------------------- |
| General         | May they use this part of the app? | `earnings.payouts.view` |
| About one thing | May they do this to this order?    | `refund` on order 7     |

General permissions arrive with the session. They are named `<area>.<domain>.view` and `.manage`. Permissions about one thing arrive with that thing: the backend sends an order together with what this person may do to it. The app never works out ownership itself.

Permissions always depend on where someone is acting:

- **the market:** staff of the sneaker market have no rights in the homes market
- **the company:** someone who works for two sellers picks one, and switching replaces every permission and clears loaded data

Anything unknown counts as no.

## Where it is checked

```mermaid
flowchart LR
  route["<b>Route</b><br/>feature-shell"] --> layout["<b>Widget</b><br/>widget host"] --> control["<b>Button or field</b><br/>directive"] --> action["<b>Action</b><br/>core/actions"] --> backend["<b>Backend</b><br/>every request"]
  backend -->|"401"| signin["Sign in, then continue"]
  backend -->|"403"| refused["Say so, and reload permissions"]
```

| Where           | What happens without permission                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------- |
| Route           | `canMatch` stops it before the code is downloaded. Visitors go to sign-in; others see "not found" |
| Widget          | A widget declares what it needs when it is registered. The host skips it                          |
| Button or field | Hidden, or disabled with a reason if the person could get access                                  |
| Action          | Visitors sign in and the action continues. Others get a message                                   |
| **Backend**     | **Refused. This is the only check that protects anything**                                        |

Lazy-loaded code isn't secret: anyone can request the file. Never put anything confidential in it.

## Rules that are easy to miss

- **Configuration can't grant access.** A layout may place a payout widget anywhere, but the widget still needs its permission. A market can only hide more.
- **Server rendering mustn't mix people up.** Each request has its own session. A page made for someone signed in is never stored in a shared cache.
- **The page's transferred data is public to that person.** The backend leaves out what they may not see, instead of the app hiding it.
- **Notifications follow permissions.** The live connection only sends what the person may see, and reconnects when they switch company.
- **Support access is visible.** Staff who need to see someone's account ask for it, see a banner while they're in, and leave a record in the audit log. They can't change passwords or payouts.

## Who can open what

This list comes from [the map](map.md). A domain that doesn't say who can open it fails the check.

<!-- map -->

| Area            | Anyone                                                                                                                                                                                                                                                                                                                                                                                                                                     | Signed in                                                                                                              | With permission                                                                                                                                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `discovery`     | landing, categories, collections, recommendations (except picked for you), guides, compare, deals, trends, events                                                                                                                                                                                                                                                                                                                          | saved                                                                                                                  |                                                                                                                                                                                                                                                     |
| `search`        | results, query, filters, map-search, photo-search, voice-search, chat-search, guided-search, number-search, wanted (except post a wanted ad)                                                                                                                                                                                                                                                                                               | saved-searches                                                                                                         |                                                                                                                                                                                                                                                     |
| `listing`       | details, history, questions, reviews (except write a review), sellers, pricing, viewings (except book a viewing, viewing), media, condition, availability, variants, location                                                                                                                                                                                                                                                              |                                                                                                                        |                                                                                                                                                                                                                                                     |
| `purchase`      | bag, auctions (except my bids), checkout, vouchers (except vouchers), gift-cards (except redeem a gift card), taxes                                                                                                                                                                                                                                                                                                                        | offers, payments, reservations, subscriptions, escrow, contracts                                                       |                                                                                                                                                                                                                                                     |
| `orders`        | protection                                                                                                                                                                                                                                                                                                                                                                                                                                 | overview, history, delivery, returns, refunds, claims, cancellations, invoices, handover, warranties                   |                                                                                                                                                                                                                                                     |
| `selling`       |                                                                                                                                                                                                                                                                                                                                                                                                                                            | onboarding                                                                                                             | overview, editor, inventory, sales, repricing, promotions, shopfront, reputation, shipping, returns-received, offers-received, team, plans                                                                                                          |
| `insights`      |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | summary, visibility, search-terms, traffic, engagement, conversion, revenue, customers, benchmarks, ad-impact, forecasts, alerts, exports                                                                                                           |
| `earnings`      |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | balance, payouts, fees, statements, tax-reports, seller-credit                                                                                                                                                                                      |
| `advertising`   |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | campaigns, boosts, creatives, budgets, reports                                                                                                                                                                                                      |
| `services`      | overview (except my services, service offer), finance (except finance application, my loan), insurance (except my policies), inspections (except book an inspection, my inspections, inspection), transport (except book transport, my transports), valuation, paperwork (except order paperwork, my paperwork), rentals (except rentals, rental booking)                                                                                  |                                                                                                                        |                                                                                                                                                                                                                                                     |
| `account`       | access, privacy, preferences                                                                                                                                                                                                                                                                                                                                                                                                               | profile, addresses, security, loyalty, verification, organizations, referrals                                          |                                                                                                                                                                                                                                                     |
| `communication` | announcements, help, assistant, abuse-reports, feedback                                                                                                                                                                                                                                                                                                                                                                                    | messages, inbox, cases                                                                                                 |                                                                                                                                                                                                                                                     |
| `community`     | forums (except start a thread), groups, stories (except write a story), members, experts (except ask an expert)                                                                                                                                                                                                                                                                                                                            |                                                                                                                        |                                                                                                                                                                                                                                                     |
| `blocks`        | all                                                                                                                                                                                                                                                                                                                                                                                                                                        |                                                                                                                        |                                                                                                                                                                                                                                                     |
| `product`       | facts, labels, records, scales, checklists (except my checklist), compatibility (except my things, add a thing), sizes (except my sizes), calculators, advice, configurator (except my builds), plans, bookings (except my bookings, booking), requests (except compare quotes, my requests, request), drawings, seating, previews, samples, places, measurements, proof, people, seasons, guidance, progress, sets (except my collection) |                                                                                                                        |                                                                                                                                                                                                                                                     |
| `content`       |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | home, articles, page-builder, emails, forms, surveys, media, social-posts, calendar, approvals, translation-desk, search-engines, content-types, print                                                                                              |
| `marketing`     |                                                                                                                                                                                                                                                                                                                                                                                                                                            | partners                                                                                                               | plan, campaigns, landing-pages, newsletters, customer-journeys, coupons, contests, launches, creators, recommendations, spin-and-win, price-comparison, brand-kit                                                                                   |
| `company-site`  | home, about, press, careers, investors, responsibility, product-tour, pricing, customers-stories, partners, trust, locations, contact                                                                                                                                                                                                                                                                                                      |                                                                                                                        | applications                                                                                                                                                                                                                                        |
| `developers`    | docs                                                                                                                                                                                                                                                                                                                                                                                                                                       | home, api-explorer, api-keys, webhooks, request-log, my-apps, app-store, installed-apps, sandbox, widgets-for-websites | app-review                                                                                                                                                                                                                                          |
| `automation`    |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | home, workflows, templates, runs, approvals, schedules, decision-tables, connectors, data-flows, robots                                                                                                                                             |
| `learning`      |                                                                                                                                                                                                                                                                                                                                                                                                                                            | home, catalog, lessons, exercises, exams, certificates, paths, webinars                                                | course-editor, groups                                                                                                                                                                                                                               |
| `documents`     |                                                                                                                                                                                                                                                                                                                                                                                                                                            | home, library, contracts, clauses, templates, signing, negotiation, data-rooms, scanning, labels                       |                                                                                                                                                                                                                                                     |
| `live`          | home, shows, room, replays, audience, hosts                                                                                                                                                                                                                                                                                                                                                                                                |                                                                                                                        | planning, control-room, moderation, results                                                                                                                                                                                                         |
| `venues`        |                                                                                                                                                                                                                                                                                                                                                                                                                                            | resale                                                                                                                 | home, events, halls, price-plans, holds, guest-lists, box-office, entry, programs, speakers, crew, exhibitors, seasons                                                                                                                              |
| `studio`        |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | markets, themes, layouts, widget-library, catalog, navigation, texts, broadcasts, notification-rules, audience-rules, experiments, selling-rules, search-tuning, publishing, sources, imports, modules, legal, web-addresses, presets, interactions |
| `analytics`     |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | health, sales, acquisition, funnels, search-quality, supply, cohorts, seller-performance, widget-performance, service-quality, dashboards                                                                                                           |
| `operations`    |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | moderation, reported, disputes, fraud, support-desk, people, roles, support-access, seller-admin, order-admin, payment-admin, verification-queue, audit, system                                                                                     |
| `platform`      |                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                                                                                                        | clients, packages, source-catalog, releases, billing, incidents                                                                                                                                                                                     |

<!-- /map -->

## Where it is in the code

| Part                                               | Code                                                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Sessions, signing in and out, "is it still you?"   | [`server/session`](../apps/marketplace/src/server/session), with a limit on attempts per account and per address         |
| Who may read, make and change each kind of thing   | [`entity-rules.ts`](../apps/marketplace/src/server/data/entity-rules.ts), applied by `entity-access.ts` on every request |
| Protection against forged requests                 | [`server/http`](../apps/marketplace/src/server/http)                                                                     |
| Who is signed in, and what they may do, in the app | `core/session`, `core/permissions`                                                                                       |
| Guards on routes and widgets                       | `core/permissions/data-access`, `core/widgets/ui`                                                                        |

Sessions are kept in the server's memory, so they end when it restarts. That is fine for a demo and nothing else: a real one needs a store that all servers share. The people who can sign in are made up.

## Sources

- [Angular: route guards](https://angular.dev/guide/routing/route-guards): never rely on them alone
- [Angular: security](https://angular.dev/best-practices/security): protection against forged requests
- [OWASP: authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html): deny by default, check every request, and look at the resource as well as the role
- [RFC 10017: OAuth for browser-based apps](https://datatracker.ietf.org/doc/draft-ietf-oauth-browser-based-apps/): the backend-for-frontend pattern
