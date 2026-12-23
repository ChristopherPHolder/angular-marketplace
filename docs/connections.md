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

`listing/details` shows widgets from 5 other areas and can start actions in more, without importing any of them.

```mermaid
flowchart LR
  shown["<b>Widgets it shows</b><br/>similar listings, from discovery/recommendations<br/>offer button, from purchase/offers<br/>buy box, from purchase/bag<br/>bid box, from purchase/auctions<br/>deposit, from purchase/payments<br/>monthly cost, from services/finance<br/>transport estimate, from services/transport<br/>variant picker, from listing/variants<br/>size table, from product/sizes<br/>share of a day, from product/facts<br/>fits mine, from product/compatibility"]
  started["<b>Actions it starts</b><br/>bag.add, in purchase/bag<br/>saved.toggle, in discovery/saved<br/>compare.add, in discovery/compare<br/>offer.start, in purchase/offers"]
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
  form-answer --> form
  job-application --> job
  workflow-run --> workflow
  installed-app --> app
  api-key --> app
  webhook --> app
  webhook-delivery --> webhook
  api-request --> api-key
  venue-event --> venue
  season --> venue
  season --> venue-event
  ticket --> venue-event
  ticket --> season
```

The chart leaves out `user`, `price`, `address`, `media-asset`, which many others use, and entities with no other links.

| Entity              | Used by                                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| `user`              | search, insights, account, automation, operations                                                              |
| `address`           | search, listing, purchase, account, operations                                                                 |
| `price`             | discovery, search, listing, purchase, insights, studio                                                         |
| `metric`            | insights, analytics                                                                                            |
| `media-asset`       | search, listing, content, company-site                                                                         |
| `client`            |                                                                                                                |
| `market`            | studio, analytics                                                                                              |
| `category`          | discovery, search, selling, insights, blocks, studio, analytics                                                |
| `seller`            | discovery, listing, selling, blocks, analytics, operations                                                     |
| `listing`           | discovery, search, listing, purchase, orders, selling, insights, services, blocks, product, studio, operations |
| `collection`        | discovery                                                                                                      |
| `guide`             | discovery, blocks                                                                                              |
| `review`            | listing, selling, blocks                                                                                       |
| `question`          | listing                                                                                                        |
| `booking`           | listing, purchase, services                                                                                    |
| `offer`             | purchase, selling                                                                                              |
| `bid`               | purchase                                                                                                       |
| `order`             | purchase, orders, selling, insights, studio, analytics, operations                                             |
| `shipment`          | orders, selling, operations                                                                                    |
| `payment`           | purchase, orders, operations                                                                                   |
| `payout`            |                                                                                                                |
| `invoice`           | orders                                                                                                         |
| `claim`             | orders, selling, analytics, operations                                                                         |
| `promotion`         | discovery, purchase, selling, blocks                                                                           |
| `campaign`          | insights, blocks                                                                                               |
| `conversation`      | search                                                                                                         |
| `notification`      | search, insights, studio                                                                                       |
| `abuse-report`      | operations                                                                                                     |
| `case`              |                                                                                                                |
| `source-connection` |                                                                                                                |
| `quote`             | services                                                                                                       |
| `task`              |                                                                                                                |
| `item`              |                                                                                                                |
| `segment`           |                                                                                                                |
| `store`             | blocks                                                                                                         |
| `article`           | content, company-site                                                                                          |
| `message-template`  |                                                                                                                |
| `form`              |                                                                                                                |
| `form-answer`       |                                                                                                                |
| `job`               | company-site                                                                                                   |
| `job-application`   | company-site                                                                                                   |
| `app`               |                                                                                                                |
| `workflow`          | automation                                                                                                     |
| `workflow-run`      | automation                                                                                                     |
| `installed-app`     |                                                                                                                |
| `api-key`           |                                                                                                                |
| `webhook`           |                                                                                                                |
| `webhook-delivery`  |                                                                                                                |
| `api-request`       |                                                                                                                |
| `venue`             | venues                                                                                                         |
| `venue-event`       | venues                                                                                                         |
| `season`            |                                                                                                                |
| `ticket`            | venues                                                                                                         |

## What a change reaches

How many of the 1,819 parts depend on these, directly or through others. The app depends on all of them, so it isn't counted. `nx affected` goes by whole libraries, so it tests more than that.

| Library                                 | Depended on by |
| --------------------------------------- | -------------: |
| `core/api/data-access`                  |            870 |
| `core/session/data-access`              |            824 |
| `entities/listing/ui`                   |            462 |
| `core/reporting/ui`                     |            102 |
| `entities/order/data-access`            |            166 |
| `purchase/bag/data-access`              |              8 |
| `listing/reviews/data-access`           |              8 |
| `listing/reviews/widget-rating-summary` |              1 |

## Every planned connection

### Widgets

| Widget              | Owned by                    | Shown in            |
| ------------------- | --------------------------- | ------------------- |
| similar listings    | `discovery/recommendations` | `listing/details`   |
| offer button        | `purchase/offers`           | `listing/details`   |
| buy box             | `purchase/bag`              | `listing/details`   |
| bid box             | `purchase/auctions`         | `listing/details`   |
| deposit             | `purchase/payments`         | `listing/details`   |
| monthly cost        | `services/finance`          | `listing/details`   |
| insurance offer     | `services/insurance`        | `purchase/checkout` |
| transport estimate  | `services/transport`        | `listing/details`   |
| address picker      | `account/addresses`         | `purchase/checkout` |
| points balance      | `account/loyalty`           | `purchase/checkout` |
| valuation teaser    | `services/valuation`        | `selling/editor`    |
| what changed        | `insights/summary`          | `selling/overview`  |
| search position     | `insights/visibility`       | `selling/inventory` |
| missed searches     | `insights/search-terms`     | `selling/editor`    |
| search bar          | `search/query`              | `discovery/landing` |
| new matches         | `search/saved-searches`     | `discovery/landing` |
| collection carousel | `discovery/collections`     | `discovery/landing` |
| variant picker      | `listing/variants`          | `listing/details`   |
| rating summary      | `listing/reviews`           | `listing/sellers`   |
| voucher field       | `purchase/vouchers`         | `purchase/checkout` |
| delivery estimate   | `orders/delivery`           | `orders/overview`   |
| display ad          | `blocks/ads`                | `discovery/landing` |
| native ad           | `blocks/ads`                | `search/results`    |
| listing carousel    | `blocks/listings`           | `discovery/landing` |
| size table          | `product/sizes`             | `listing/details`   |
| share of a day      | `product/facts`             | `listing/details`   |
| fits mine           | `product/compatibility`     | `listing/details`   |

### Actions

| Action           | Started in                | Handled by              |
| ---------------- | ------------------------- | ----------------------- |
| bag.add          | `listing/details`         | `purchase/bag`          |
| bag.add          | `discovery/deals`         | `purchase/bag`          |
| saved.toggle     | `listing/details`         | `discovery/saved`       |
| saved.toggle     | `search/results`          | `discovery/saved`       |
| compare.add      | `listing/details`         | `discovery/compare`     |
| offer.start      | `listing/details`         | `purchase/offers`       |
| checkout.start   | `purchase/offers`         | `purchase/checkout`     |
| return.start     | `communication/assistant` | `orders/returns`        |
| sign-in.start    | `purchase/auctions`       | `account/access`        |
| sign-in.start    | `purchase/checkout`       | `account/access`        |
| sign-in.start    | `discovery/saved`         | `account/access`        |
| review.write     | `orders/history`          | `listing/reviews`       |
| insurance.quote  | `orders/handover`         | `services/insurance`    |
| transport.quote  | `purchase/checkout`       | `services/transport`    |
| valuation.start  | `selling/editor`          | `services/valuation`    |
| repricing.start  | `insights/benchmarks`     | `selling/repricing`     |
| sign-in.start    | `purchase/offers`         | `account/access`        |
| sign-in.start    | `listing/questions`       | `account/access`        |
| identity.confirm | `earnings/payouts`        | `account/access`        |
| company.switch   | `selling/overview`        | `account/access`        |
| checkout.start   | `purchase/bag`            | `purchase/checkout`     |
| checkout.start   | `purchase/auctions`       | `purchase/checkout`     |
| checkout.start   | `purchase/reservations`   | `purchase/checkout`     |
| bag.add          | `blocks/ads`              | `purchase/bag`          |
| bag.add          | `business/order-lists`    | `purchase/bag`          |
| bag.add          | `business/quick-order`    | `purchase/bag`          |
| bag.add          | `live/room`               | `purchase/bag`          |
| media.pick       | `marketing/campaigns`     | `content/media`         |
| widget.pick      | `content/page-builder`    | `studio/widget-library` |

### Topics

| Topic                 | Pushed by                  | Listened to by              |
| --------------------- | -------------------------- | --------------------------- |
| bag.item-added        | `purchase/bag`             | `discovery/recommendations` |
| offer.received        | `purchase/offers`          | `selling/offers-received`   |
| offer.accepted        | `selling/offers-received`  | `purchase/offers`           |
| auction.outbid        | `purchase/auctions`        | `communication/inbox`       |
| order.placed          | `purchase/checkout`        | `orders/history`            |
| order.placed          | `purchase/checkout`        | `selling/sales`             |
| order.placed          | `purchase/checkout`        | `account/loyalty`           |
| order.shipped         | `selling/shipping`         | `orders/delivery`           |
| order.cancelled       | `orders/cancellations`     | `selling/sales`             |
| return.requested      | `orders/returns`           | `selling/returns-received`  |
| refund.sent           | `selling/returns-received` | `orders/refunds`            |
| claim.opened          | `orders/claims`            | `operations/disputes`       |
| claim.resolved        | `operations/disputes`      | `orders/claims`             |
| listing.published     | `selling/editor`           | `search/saved-searches`     |
| listing.price-dropped | `selling/repricing`        | `listing/pricing`           |
| listing.blocked       | `operations/moderation`    | `selling/inventory`         |
| review.posted         | `listing/reviews`          | `selling/reputation`        |
| question.asked        | `listing/questions`        | `communication/inbox`       |
| market.published      | `studio/publishing`        | `operations/audit`          |
| insight.triggered     | `insights/alerts`          | `communication/inbox`       |
| search.new-match      | `search/saved-searches`    | `communication/inbox`       |
| wanted.posted         | `search/wanted`            | `selling/overview`          |
| session.new-device    | `account/security`         | `communication/inbox`       |
| role.changed          | `selling/team`             | `communication/inbox`       |
| module.switched       | `studio/modules`           | `operations/audit`          |
| order.placed          | `purchase/checkout`        | `warehouse/picking`         |
| article.published     | `content/articles`         | `communication/inbox`       |
| application.received  | `company-site/careers`     | `company-site/applications` |
| order.placed          | `purchase/checkout`        | `automation/workflows`      |
| order.placed          | `purchase/checkout`        | `venues/entry`              |

These are examples to build against, not a limit. Layouts can place any widget anywhere.
