# Connections

Written by `npm run map` from [`tools/map/map.json`](../tools/map/map.json).

Areas can't import each other, but they still have to work together. They do so in four ways:

| Way    | Used for                            | Example                                     |
| ------ | ----------------------------------- | ------------------------------------------- |
| Entity | Sharing what a thing _is_           | `orders` and `selling` both show an `order` |
| Widget | Showing another area's piece        | The offer button on the listing page        |
| Action | Asking another area to do something | Adding to the bag                           |
| Topic  | Saying that something happened      | `order.placed`                              |

## A buyer makes an offer

```mermaid
sequenceDiagram
  actor Buyer
  participant Listing as listing/details
  participant Offers as purchase/offers
  participant Notify as core/notifications
  participant Selling as selling/offers-received
  actor Seller
  Buyer->>Listing: opens the listing
  Listing->>Offers: shows the "offer button" widget
  Buyer->>Offers: offers 9,000 euros
  Offers->>Notify: offer.received
  Notify->>Selling: the new offer appears
  Notify-->>Seller: bell and email
  Seller->>Selling: accepts
  Selling->>Notify: offer.accepted
  Notify->>Offers: the offer updates
  Notify-->>Buyer: "Accepted. Pay now"
```

## From payment to a return

```mermaid
sequenceDiagram
  participant Checkout as purchase/checkout
  participant Sales as selling/sales
  participant Shipping as selling/shipping
  participant Delivery as orders/delivery
  participant Returns as orders/returns
  participant Received as selling/returns-received
  participant Refunds as orders/refunds
  Checkout->>Sales: order.placed
  Note over Checkout,Sales: orders/history and account/loyalty listen too
  Shipping->>Delivery: order.shipped
  Returns->>Received: return.requested
  Received->>Refunds: refund.sent
```

Every arrow is a topic that goes through `core/notifications`.

## A seller wants to be seen more

```mermaid
flowchart LR
  search["search/results<br/>counts who was shown, and where"] --> tracking["core/tracking"]
  tracking --> backend[("Backend")]
  backend --> visibility["<b>insights/visibility</b><br/>impressions and search position"]
  backend --> staff["<b>analytics/search-quality</b><br/>the same, for the whole market"]
  visibility -->|"boost.start"| boosts["advertising/boosts"]
  visibility -->|"widget"| inventory["selling/inventory<br/>position next to each listing"]
  staff -->|"widget"| tuning["studio/search-tuning"]
  boosts -->|"sponsored listings"| search
  tuning -->|"ranking"| search
```

## The busiest page

`listing/details` shows widgets from 6 other areas and can start actions in more, without importing any of them.

```mermaid
flowchart LR
  shown["<b>Widgets it shows</b><br/>similar listings, from discovery/recommendations<br/>offer button, from purchase/offers<br/>buy box, from purchase/bag<br/>bid box, from purchase/auctions<br/>deposit, from purchase/payments<br/>contact seller, from communication/messages<br/>monthly cost, from services/finance<br/>transport estimate, from services/transport<br/>variant picker, from listing/variants<br/>size table, from product/sizes<br/>floor plan, from product/drawings<br/>seat map, from product/seating<br/>share of a day, from product/facts"]
  started["<b>Actions it starts</b><br/>bag.add, in purchase/bag<br/>saved.toggle, in discovery/saved<br/>compare.add, in discovery/compare<br/>offer.start, in purchase/offers<br/>message.start, in communication/messages<br/>report.start, in communication/abuse-reports<br/>quote.start, in product/requests"]
  shown --> page["<b>listing/details</b>"] --> started
```

## Entities

An entity is a thing that several areas talk about. It holds the type, the contract for whoever supplies it, the API calls, a card or label to show it, and sample data for tests.

```mermaid
flowchart LR
  market --> client
  category --> market
  listing --> category
  listing --> seller
  collection --> listing
  booking --> listing
  offer --> listing
  bid --> listing
  order --> listing
  shipment --> order
  payment --> order
  payout --> seller
  invoice --> order
  claim --> order
  campaign --> listing
  campaign --> promotion
  abuse-report --> listing
  case --> conversation
  source-connection --> market
  item --> category
  shift --> store
  form-answer --> form
  marketing-campaign --> segment
  workflow-run --> workflow
  course-progress --> course
  venue-event --> venue
  season --> venue
  season --> venue-event
  ticket --> venue-event
  ticket --> season
```

The chart leaves out `user`, `price`, `address`, `media-asset`, which many others use, and entities with no other links.

| Entity               | Used by                                                                                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user`               | search, selling, insights, account, communication, community, marketing, company-site, learning, documents, live, venues, studio, analytics, operations  |
| `address`            | search, listing, purchase, account                                                                                                                       |
| `price`              | discovery, search, listing, purchase, selling, insights, earnings, company-site, venues, studio                                                          |
| `metric`             | insights, company-site, live, analytics                                                                                                                  |
| `media-asset`        | search, listing, selling, advertising, account, community, content, marketing, company-site, learning                                                    |
| `client`             | platform                                                                                                                                                 |
| `market`             | studio, analytics, operations, platform                                                                                                                  |
| `category`           | discovery, search, selling, insights, blocks, studio, analytics                                                                                          |
| `seller`             | discovery, listing, selling, blocks, analytics, operations                                                                                               |
| `listing`            | discovery, search, listing, purchase, orders, selling, insights, advertising, services, blocks, product, marketing, developers, live, studio, operations |
| `collection`         | discovery, selling, blocks                                                                                                                               |
| `guide`              | discovery, communication, community, blocks                                                                                                              |
| `review`             | listing, selling, blocks                                                                                                                                 |
| `question`           | listing, community, live                                                                                                                                 |
| `booking`            | listing, purchase, services, product, company-site, learning                                                                                             |
| `offer`              | purchase, selling                                                                                                                                        |
| `bid`                | purchase                                                                                                                                                 |
| `order`              | purchase, orders, selling, insights, account, analytics, operations                                                                                      |
| `shipment`           | orders, selling, operations                                                                                                                              |
| `payment`            | purchase, orders, earnings, venues, operations                                                                                                           |
| `payout`             | earnings, operations                                                                                                                                     |
| `invoice`            | orders, earnings, platform                                                                                                                               |
| `claim`              | orders, selling, analytics, operations                                                                                                                   |
| `promotion`          | discovery, purchase, selling, account, blocks, marketing                                                                                                 |
| `campaign`           | insights, advertising, blocks                                                                                                                            |
| `conversation`       | search, communication, community, documents, operations                                                                                                  |
| `notification`       | search, insights, account, communication, studio                                                                                                         |
| `abuse-report`       | communication, live, operations                                                                                                                          |
| `case`               | communication, operations                                                                                                                                |
| `source-connection`  | marketing, automation, studio, platform                                                                                                                  |
| `quote`              | services, product                                                                                                                                        |
| `task`               | content, automation, venues                                                                                                                              |
| `document`           | content, company-site, documents                                                                                                                         |
| `company`            | documents, venues                                                                                                                                        |
| `item`               | marketing                                                                                                                                                |
| `segment`            | marketing                                                                                                                                                |
| `store`              | company-site                                                                                                                                             |
| `shift`              | venues                                                                                                                                                   |
| `article`            | content, marketing, company-site, developers                                                                                                             |
| `message-template`   | content, marketing                                                                                                                                       |
| `form`               | content                                                                                                                                                  |
| `form-answer`        |                                                                                                                                                          |
| `marketing-campaign` | marketing                                                                                                                                                |
| `partner`            | marketing, company-site                                                                                                                                  |
| `job`                | company-site                                                                                                                                             |
| `app`                | developers                                                                                                                                               |
| `workflow`           | automation                                                                                                                                               |
| `workflow-run`       | automation                                                                                                                                               |
| `course`             | learning                                                                                                                                                 |
| `course-progress`    | learning                                                                                                                                                 |
| `live-show`          | live                                                                                                                                                     |
| `venue`              | venues                                                                                                                                                   |
| `venue-event`        | venues                                                                                                                                                   |
| `season`             | venues                                                                                                                                                   |
| `ticket`             | venues                                                                                                                                                   |

## What a change reaches

How many of the 3,044 libraries depend on these, directly or through others. The app depends on all of them, so it isn't counted. This is what `nx affected` would rebuild and retest.

| Library                                 | Depended on by |
| --------------------------------------- | -------------: |
| `core/api/data-access`                  |          1,412 |
| `core/session/data-access`              |          1,287 |
| `entities/listing/ui`                   |            743 |
| `core/reporting/ui`                     |            101 |
| `entities/order/data-access`            |            179 |
| `purchase/bag/data-access`              |              7 |
| `listing/reviews/ui`                    |              6 |
| `listing/reviews/widget-rating-summary` |              0 |

## Every planned connection

### Widgets

| Widget              | Owned by                       | Shown in                 |
| ------------------- | ------------------------------ | ------------------------ |
| sponsored listings  | `advertising/boosts`           | `search/results`         |
| similar listings    | `discovery/recommendations`    | `listing/details`        |
| offer button        | `purchase/offers`              | `listing/details`        |
| buy box             | `purchase/bag`                 | `listing/details`        |
| bid box             | `purchase/auctions`            | `listing/details`        |
| deposit             | `purchase/payments`            | `listing/details`        |
| contact seller      | `communication/messages`       | `listing/details`        |
| monthly cost        | `services/finance`             | `listing/details`        |
| insurance offer     | `services/insurance`           | `purchase/checkout`      |
| transport estimate  | `services/transport`           | `listing/details`        |
| address picker      | `account/addresses`            | `purchase/checkout`      |
| points balance      | `account/loyalty`              | `purchase/checkout`      |
| suggested articles  | `communication/help`           | `orders/claims`          |
| next payout         | `earnings/payouts`             | `selling/overview`       |
| fee estimate        | `earnings/fees`                | `selling/editor`         |
| campaign status     | `advertising/campaigns`        | `selling/overview`       |
| valuation teaser    | `services/valuation`           | `selling/editor`         |
| story strip         | `community/stories`            | `discovery/landing`      |
| expert answer       | `community/experts`            | `listing/questions`      |
| risk score          | `operations/fraud`             | `operations/order-admin` |
| metric tile         | `analytics/health`             | `studio/markets`         |
| widget score        | `analytics/widget-performance` | `studio/layouts`         |
| zero-result rate    | `analytics/search-quality`     | `studio/search-tuning`   |
| complaint rate      | `analytics/service-quality`    | `operations/disputes`    |
| what changed        | `insights/summary`             | `selling/overview`       |
| search position     | `insights/visibility`          | `selling/inventory`      |
| missed searches     | `insights/search-terms`        | `selling/editor`         |
| ad contribution     | `insights/ad-impact`           | `advertising/reports`    |
| search bar          | `search/query`                 | `discovery/landing`      |
| new matches         | `search/saved-searches`        | `discovery/landing`      |
| collection carousel | `discovery/collections`        | `discovery/landing`      |
| variant picker      | `listing/variants`             | `listing/details`        |
| rating summary      | `listing/reviews`              | `listing/sellers`        |
| voucher field       | `purchase/vouchers`            | `purchase/checkout`      |
| delivery estimate   | `orders/delivery`              | `orders/overview`        |
| source health       | `studio/sources`               | `studio/publishing`      |
| display ad          | `blocks/ads`                   | `discovery/landing`      |
| native ad           | `blocks/ads`                   | `search/results`         |
| listing carousel    | `blocks/listings`              | `discovery/landing`      |
| size table          | `product/sizes`                | `listing/details`        |
| floor plan          | `product/drawings`             | `listing/details`        |
| seat map            | `product/seating`              | `listing/details`        |
| share of a day      | `product/facts`                | `listing/details`        |
| fits mine           | `product/compatibility`        | `search/results`         |
| live now            | `live/home`                    | `discovery/landing`      |
| running contest     | `marketing/contests`           | `discovery/landing`      |
| continue learning   | `learning/home`                | `selling/overview`       |
| papers to sign      | `documents/home`               | `account/profile`        |

### Actions

| Action           | Started in                | Handled by                    |
| ---------------- | ------------------------- | ----------------------------- |
| bag.add          | `listing/details`         | `purchase/bag`                |
| bag.add          | `discovery/deals`         | `purchase/bag`                |
| saved.toggle     | `listing/details`         | `discovery/saved`             |
| saved.toggle     | `search/results`          | `discovery/saved`             |
| compare.add      | `listing/details`         | `discovery/compare`           |
| offer.start      | `listing/details`         | `purchase/offers`             |
| checkout.start   | `purchase/offers`         | `purchase/checkout`           |
| message.start    | `listing/details`         | `communication/messages`      |
| message.start    | `listing/sellers`         | `communication/messages`      |
| message.start    | `orders/history`          | `communication/messages`      |
| message.start    | `selling/sales`           | `communication/messages`      |
| report.start     | `listing/details`         | `communication/abuse-reports` |
| report.start     | `community/forums`        | `communication/abuse-reports` |
| return.start     | `communication/assistant` | `orders/returns`              |
| sign-in.start    | `purchase/auctions`       | `account/access`              |
| sign-in.start    | `purchase/checkout`       | `account/access`              |
| sign-in.start    | `discovery/saved`         | `account/access`              |
| boost.start      | `selling/inventory`       | `advertising/boosts`          |
| review.write     | `orders/history`          | `listing/reviews`             |
| insurance.quote  | `orders/handover`         | `services/insurance`          |
| transport.quote  | `purchase/checkout`       | `services/transport`          |
| valuation.start  | `selling/editor`          | `services/valuation`          |
| boost.start      | `insights/visibility`     | `advertising/boosts`          |
| repricing.start  | `insights/benchmarks`     | `selling/repricing`           |
| sign-in.start    | `purchase/offers`         | `account/access`              |
| sign-in.start    | `listing/questions`       | `account/access`              |
| identity.confirm | `earnings/payouts`        | `account/access`              |
| identity.confirm | `account/security`        | `account/access`              |
| company.switch   | `selling/overview`        | `account/access`              |
| checkout.start   | `purchase/bag`            | `purchase/checkout`           |
| checkout.start   | `purchase/auctions`       | `purchase/checkout`           |
| checkout.start   | `purchase/reservations`   | `purchase/checkout`           |
| bag.add          | `blocks/ads`              | `purchase/bag`                |
| quote.start      | `listing/details`         | `product/requests`            |
| bag.add          | `live/room`               | `purchase/bag`                |
| media.pick       | `marketing/campaigns`     | `content/media`               |
| sign.start       | `purchase/contracts`      | `documents/signing`           |

### Topics

| Topic                    | Pushed by                       | Listened to by                  |
| ------------------------ | ------------------------------- | ------------------------------- |
| bag.item-added           | `purchase/bag`                  | `discovery/recommendations`     |
| offer.received           | `purchase/offers`               | `selling/offers-received`       |
| offer.accepted           | `selling/offers-received`       | `purchase/offers`               |
| auction.outbid           | `purchase/auctions`             | `communication/inbox`           |
| order.placed             | `purchase/checkout`             | `orders/history`                |
| order.placed             | `purchase/checkout`             | `selling/sales`                 |
| order.placed             | `purchase/checkout`             | `account/loyalty`               |
| order.shipped            | `selling/shipping`              | `orders/delivery`               |
| order.cancelled          | `orders/cancellations`          | `selling/sales`                 |
| return.requested         | `orders/returns`                | `selling/returns-received`      |
| refund.sent              | `selling/returns-received`      | `orders/refunds`                |
| claim.opened             | `orders/claims`                 | `operations/disputes`           |
| claim.resolved           | `operations/disputes`           | `orders/claims`                 |
| payout.sent              | `operations/payment-admin`      | `earnings/payouts`              |
| listing.published        | `selling/editor`                | `search/saved-searches`         |
| listing.price-dropped    | `selling/repricing`             | `listing/pricing`               |
| listing.reported         | `communication/abuse-reports`   | `operations/reported`           |
| listing.blocked          | `operations/moderation`         | `selling/inventory`             |
| case.opened              | `communication/cases`           | `operations/support-desk`       |
| case.answered            | `operations/support-desk`       | `communication/cases`           |
| identity.submitted       | `account/verification`          | `operations/verification-queue` |
| identity.approved        | `operations/verification-queue` | `account/verification`          |
| review.posted            | `listing/reviews`               | `selling/reputation`            |
| question.asked           | `listing/questions`             | `communication/inbox`           |
| market.published         | `studio/publishing`             | `operations/audit`              |
| market.announcement      | `studio/broadcasts`             | `communication/announcements`   |
| campaign.budget-spent    | `advertising/budgets`           | `communication/inbox`           |
| insight.triggered        | `insights/alerts`               | `communication/inbox`           |
| search.new-match         | `search/saved-searches`         | `communication/inbox`           |
| wanted.posted            | `search/wanted`                 | `selling/overview`              |
| session.new-device       | `account/security`              | `communication/inbox`           |
| role.changed             | `operations/roles`              | `operations/audit`              |
| role.changed             | `selling/team`                  | `communication/inbox`           |
| support-access.requested | `operations/support-access`     | `communication/inbox`           |
| support-access.started   | `operations/support-access`     | `operations/audit`              |
| source.failed            | `studio/sources`                | `communication/inbox`           |
| import.finished          | `studio/imports`                | `operations/moderation`         |
| module.switched          | `studio/modules`                | `operations/audit`              |
| article.published        | `content/articles`              | `communication/inbox`           |
| content.approved         | `content/approvals`             | `content/articles`              |
| form.answered            | `content/forms`                 | `automation/workflows`          |
| campaign.started         | `marketing/campaigns`           | `discovery/deals`               |
| contest.won              | `marketing/contests`            | `communication/inbox`           |
| application.received     | `company-site/careers`          | `company-site/applications`     |
| webhook.failed           | `developers/webhooks`           | `communication/inbox`           |
| approval.requested       | `automation/approvals`          | `communication/inbox`           |
| order.placed             | `purchase/checkout`             | `automation/workflows`          |
| course.finished          | `learning/exams`                | `learning/certificates`         |
| document.signed          | `documents/signing`             | `documents/contracts`           |
| show.started             | `live/control-room`             | `communication/inbox`           |
| order.placed             | `purchase/checkout`             | `venues/entry`                  |

These are examples to build against, not a limit. Layouts can place any widget anywhere.
