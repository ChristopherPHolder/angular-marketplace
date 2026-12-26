# Connections

The lists come from the code and from [`tools/map/map.json`](../tools/map/map.json), by `npm run map`.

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

<!-- busiest -->

`listing/details` shows widgets from 6 other areas and can start actions in more, without importing any of them.

```mermaid
flowchart LR
  shown["<b>Widgets it shows</b><br/>similar listings, from discovery/recommendations<br/>offer button, from purchase/offers<br/>buy box, from purchase/bag<br/>bid box, from purchase/auctions<br/>deposit, from purchase/payments<br/>contact seller, from communication/messages<br/>monthly cost, from services/finance<br/>transport estimate, from services/transport<br/>variant picker, from listing/variants<br/>size table, from product/sizes<br/>floor plan, from product/drawings<br/>seat map, from product/seating<br/>share of a day, from product/facts<br/>fits mine, from product/compatibility<br/>recall notice, from compliance/recalls"]
  started["<b>Actions it starts</b><br/>bag.add, in purchase/bag<br/>saved.toggle, in discovery/saved<br/>compare.toggle, in discovery/compare<br/>offer.start, in purchase/offers<br/>message.start, in communication/messages<br/>report.start, in communication/abuse-reports<br/>requisition.start, in business/requisitions<br/>trade-in.start, in repairs/trade-in<br/>quote.start, in product/requests"]
  shown --> page["<b>listing/details</b>"] --> started
```

<!-- /busiest -->

## Entities

An entity is a thing that several areas talk about. It holds the type, the contract for whoever supplies it, the API calls, how it is shown, and sample data for tests.

<!-- entities -->

| Entity               | Areas and other entities that use it                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `user`               | account, analytics, automation, communication, community, compliance, customers, documents, facilities, field-service, fleet, helpdesk, identity, learning, live, marketing, operations, organization, personalization, procurement, projects, quoting, records, recurring, rentals, reporting, returns-center, rewards, rules-engine, saleroom, search, staff, studio, trust-safety, venues     |
| `address`            | account, field-service, fulfilment, listing, operations, organization, procurement, purchase, records, returns-center, search                                                                                                                                                                                                                                                                    |
| `price`              | listing, purchase                                                                                                                                                                                                                                                                                                                                                                                |
| `metric`             | analytics, business, commissions, company-site, cross-border, facilities, finance, fleet, helpdesk, identity, insights, integrations, live, merchandising, personalization, planning, procurement, purchasing, records, recurring, reporting, returns-center, seller-relations, seller-success, sourcing, stores, sustainability, treasury, trust-safety                                         |
| `media-asset`        | advertising, catalog-ops, community, company-site, content, learning, listing, marketing, merchandising, product-data, quality, records, search, wholesale                                                                                                                                                                                                                                       |
| `client`             | platform, records                                                                                                                                                                                                                                                                                                                                                                                |
| `market`             | analytics, commissions, contract-pricing, cross-border, operations, platform, records, seller-relations, studio, treasury                                                                                                                                                                                                                                                                        |
| `category`           | analytics, blocks, catalog-ops, commissions, cross-border, discovery, insights, merchandising, personalization, planning, quality, records, returns-center, search, seller-relations, seller-success, selling, sourcing, studio                                                                                                                                                                  |
| `seller`             | advertising, analytics, blocks, commissions, communication, discovery, listing, operations, records, seller-relations, seller-success, selling, trust-safety                                                                                                                                                                                                                                     |
| `listing`            | advertising, blocks, business, catalog-ops, commissions, communication, contract-pricing, cross-border, developers, discovery, insights, listing, live, marketing, merchandising, operations, orders, personalization, procurement, product, purchase, records, repairs, saleroom, search, seller-success, selling, services, stores, studio, sustainability, trust-safety                       |
| `collection`         | blocks, business, discovery, merchandising, records                                                                                                                                                                                                                                                                                                                                              |
| `guide`              | blocks, communication, community, discovery, records                                                                                                                                                                                                                                                                                                                                             |
| `review`             | blocks, field-service, listing, records, selling, trust-safety                                                                                                                                                                                                                                                                                                                                   |
| `comment`            | discovery                                                                                                                                                                                                                                                                                                                                                                                        |
| `saved-search`       | search                                                                                                                                                                                                                                                                                                                                                                                           |
| `question`           | community, listing, live, records                                                                                                                                                                                                                                                                                                                                                                |
| `booking`            | facilities, field-service, learning, listing, product, purchase, records, rentals, services, stores                                                                                                                                                                                                                                                                                              |
| `offer`              | communication, purchase, records, saleroom, selling                                                                                                                                                                                                                                                                                                                                              |
| `bid`                | orders, purchase, records, saleroom, sourcing                                                                                                                                                                                                                                                                                                                                                    |
| `order`              | account, analytics, business, customers, field-service, fulfilment, insights, integrations, listing, operations, orders, procurement, purchase, quoting, records, returns-center, rewards, rules-engine, seller-success, selling, stores, studio, sustainability, warehouse, wholesale                                                                                                           |
| `shipment`           | cross-border, fleet, fulfilment, operations, orders, procurement, quality, records, recurring, returns-center, selling, shipping-desk, sustainability, warehouse                                                                                                                                                                                                                                 |
| `payment`            | commissions, cross-border, earnings, field-service, insurance, operations, orders, procurement, purchase, records, recurring, rentals, returns-center, stores, sustainability, treasury, wholesale                                                                                                                                                                                               |
| `payout`             | commissions, contract-pricing, earnings, operations, quoting, records                                                                                                                                                                                                                                                                                                                            |
| `invoice`            | commissions, earnings, field-service, finance, orders, organization, platform, procurement, purchasing, records, recurring, saleroom, shipping-desk, treasury, wholesale                                                                                                                                                                                                                         |
| `claim`              | analytics, insurance, operations, orders, records, rentals, returns-center, selling, shipping-desk, stores, treasury, warehouse                                                                                                                                                                                                                                                                  |
| `promotion`          | blocks, commissions, contract-pricing, customers, discovery, marketing, merchandising, personalization, purchase, records, selling                                                                                                                                                                                                                                                               |
| `campaign`           | advertising, blocks, insights, personalization, records, rewards, seller-relations                                                                                                                                                                                                                                                                                                               |
| `conversation`       | communication, community, customers, documents, field-service, helpdesk, operations, organization, quoting, records, reporting, search                                                                                                                                                                                                                                                           |
| `notification`       | communication, insights, insurance, integrations, records, rentals, reporting, rules-engine, shipping-desk, studio                                                                                                                                                                                                                                                                               |
| `abuse-report`       | communication, insurance, live, operations, records, returns-center, treasury, trust-safety                                                                                                                                                                                                                                                                                                      |
| `case`               | communication, compliance, fulfilment, helpdesk, integrations, operations, projects, purchasing, quality, records, rules-engine, seller-relations, seller-success, trust-safety                                                                                                                                                                                                                  |
| `source-connection`  | automation, catalog-ops, identity, integrations, marketing, platform, procurement, product-data, records, reporting, studio                                                                                                                                                                                                                                                                      |
| `quote`              | field-service, insurance, product, quoting, records, repairs, seller-relations, services, shipping-desk, sourcing                                                                                                                                                                                                                                                                                |
| `task`               | automation, catalog-ops, compliance, content, contract-pricing, cross-border, customers, facilities, field-service, finance, fleet, fulfilment, helpdesk, identity, insurance, integrations, product-data, projects, purchasing, quality, records, rentals, repairs, returns-center, seller-relations, seller-success, shipping-desk, sourcing, staff, treasury, trust-safety, venues, warehouse |
| `document`           | company-site, compliance, content, cross-border, customers, documents, facilities, finance, integrations, organization, projects, purchasing, quoting, records, reporting, rules-engine, shipping-desk, sourcing, staff, sustainability, treasury, trust-safety                                                                                                                                  |
| `company`            | business, catalog-ops, contract-pricing, customers, documents, identity, integrations, merchandising, organization, procurement, quoting, records, rewards, seller-relations, sourcing, treasury, trust-safety, venues, wholesale                                                                                                                                                                |
| `budget`             | business, contract-pricing, finance, organization, planning, projects, records, wholesale                                                                                                                                                                                                                                                                                                        |
| `item`               | catalog-ops, compliance, contract-pricing, cross-border, fulfilment, marketing, merchandising, planning, procurement, product-data, quality, quoting, records, recurring, rentals, returns-center, rewards, shipping-desk, sustainability, wholesale                                                                                                                                             |
| `segment`            | customers, marketing, personalization, records, recurring, seller-relations                                                                                                                                                                                                                                                                                                                      |
| `supplier`           | cross-border, facilities, finance, fulfilment, planning, projects, purchasing, quality, records, returns-center, sourcing, sustainability                                                                                                                                                                                                                                                        |
| `supplier-price`     | contract-pricing, purchasing, records                                                                                                                                                                                                                                                                                                                                                            |
| `purchase-order`     | fulfilment, planning, procurement, purchasing, records, sourcing, warehouse                                                                                                                                                                                                                                                                                                                      |
| `storage-place`      | records, warehouse                                                                                                                                                                                                                                                                                                                                                                               |
| `stock-item`         | facilities, field-service, fulfilment, planning, purchasing, records, repairs, returns-center, stores, warehouse, wholesale                                                                                                                                                                                                                                                                      |
| `stock-movement`     | quality, records, warehouse                                                                                                                                                                                                                                                                                                                                                                      |
| `vehicle`            | field-service, fleet, records                                                                                                                                                                                                                                                                                                                                                                    |
| `route`              | field-service, fleet, records, rentals                                                                                                                                                                                                                                                                                                                                                           |
| `delivery-area`      | fleet, records, shipping-desk, wholesale                                                                                                                                                                                                                                                                                                                                                         |
| `store`              | blocks, company-site, facilities, fulfilment, planning, records, returns-center, stores, sustainability                                                                                                                                                                                                                                                                                          |
| `till`               | records, stores                                                                                                                                                                                                                                                                                                                                                                                  |
| `shift`              | fleet, records, staff, venues                                                                                                                                                                                                                                                                                                                                                                    |
| `time-entry`         | projects, records, staff                                                                                                                                                                                                                                                                                                                                                                         |
| `absence`            | records, staff                                                                                                                                                                                                                                                                                                                                                                                   |
| `training`           | records, staff                                                                                                                                                                                                                                                                                                                                                                                   |
| `ledger-account`     | finance, records, treasury                                                                                                                                                                                                                                                                                                                                                                       |
| `ledger-entry`       | commissions, cross-border, finance, insurance, records, recurring, rewards, treasury                                                                                                                                                                                                                                                                                                             |
| `bank-transaction`   | commissions, cross-border, finance, records, treasury                                                                                                                                                                                                                                                                                                                                            |
| `requisition`        | business, facilities, procurement, records                                                                                                                                                                                                                                                                                                                                                       |
| `recall`             | compliance, records, trust-safety                                                                                                                                                                                                                                                                                                                                                                |
| `repair`             | records, repairs                                                                                                                                                                                                                                                                                                                                                                                 |
| `auction-sale`       | records, saleroom, sourcing                                                                                                                                                                                                                                                                                                                                                                      |
| `consignment`        | records, saleroom, wholesale                                                                                                                                                                                                                                                                                                                                                                     |
| `lot`                | records, saleroom                                                                                                                                                                                                                                                                                                                                                                                |
| `bidder`             | records, saleroom                                                                                                                                                                                                                                                                                                                                                                                |
| `article`            | company-site, content, developers, helpdesk, marketing, personalization, projects, records                                                                                                                                                                                                                                                                                                       |
| `message-template`   | content, helpdesk, marketing, personalization, records, seller-relations                                                                                                                                                                                                                                                                                                                         |
| `form`               | content, field-service, helpdesk, procurement, projects, records, seller-relations, sourcing, sustainability, wholesale                                                                                                                                                                                                                                                                          |
| `form-answer`        | content, records                                                                                                                                                                                                                                                                                                                                                                                 |
| `marketing-campaign` | marketing, records                                                                                                                                                                                                                                                                                                                                                                               |
| `partner`            | company-site, cross-border, insurance, marketing, records, rewards, seller-relations, treasury                                                                                                                                                                                                                                                                                                   |
| `job`                | company-site, records                                                                                                                                                                                                                                                                                                                                                                            |
| `job-application`    | company-site, records                                                                                                                                                                                                                                                                                                                                                                            |
| `app`                | developers, integrations, records, rules-engine                                                                                                                                                                                                                                                                                                                                                  |
| `workflow`           | automation, records                                                                                                                                                                                                                                                                                                                                                                              |
| `workflow-run`       | automation, records                                                                                                                                                                                                                                                                                                                                                                              |
| `installed-app`      | developers, records                                                                                                                                                                                                                                                                                                                                                                              |
| `api-key`            | developers, identity, integrations, records                                                                                                                                                                                                                                                                                                                                                      |
| `webhook`            | developers, integrations, records                                                                                                                                                                                                                                                                                                                                                                |
| `webhook-delivery`   | developers, records                                                                                                                                                                                                                                                                                                                                                                              |
| `api-request`        | developers, integrations, records                                                                                                                                                                                                                                                                                                                                                                |
| `course`             | learning, records, seller-success                                                                                                                                                                                                                                                                                                                                                                |
| `course-progress`    | learning, records                                                                                                                                                                                                                                                                                                                                                                                |
| `live-show`          | live, records                                                                                                                                                                                                                                                                                                                                                                                    |
| `venue`              | records, venues                                                                                                                                                                                                                                                                                                                                                                                  |
| `venue-event`        | records, venues                                                                                                                                                                                                                                                                                                                                                                                  |
| `season`             | merchandising, records, venues, wholesale                                                                                                                                                                                                                                                                                                                                                        |
| `ticket`             | records, venues                                                                                                                                                                                                                                                                                                                                                                                  |
| `plan`               | commissions, facilities, field-service, fulfilment, insurance, merchandising, planning, quality, records, recurring, rewards, seller-relations, treasury                                                                                                                                                                                                                                         |
| `asset`              | facilities, records, rentals                                                                                                                                                                                                                                                                                                                                                                     |
| `carrier`            | records, returns-center, shipping-desk, sustainability                                                                                                                                                                                                                                                                                                                                           |
| `approval-rule`      | organization, quoting, records, rules-engine, treasury                                                                                                                                                                                                                                                                                                                                           |
| `business-rule`      | catalog-ops, commissions, contract-pricing, cross-border, fulfilment, helpdesk, identity, insurance, integrations, merchandising, personalization, quoting, records, rewards, rules-engine, shipping-desk, sustainability, trust-safety, wholesale                                                                                                                                               |
| `catalog`            | contract-pricing, procurement, records, wholesale                                                                                                                                                                                                                                                                                                                                                |
| `certificate`        | catalog-ops, field-service, insurance, organization, quality, records, rentals, seller-success, sourcing, sustainability, trust-safety                                                                                                                                                                                                                                                           |
| `contract`           | commissions, contract-pricing, cross-border, facilities, field-service, insurance, procurement, projects, quoting, records, rentals, shipping-desk, sourcing, treasury, wholesale                                                                                                                                                                                                                |
| `cover`              | insurance, records                                                                                                                                                                                                                                                                                                                                                                               |
| `experiment`         | personalization, planning, records, rules-engine, trust-safety                                                                                                                                                                                                                                                                                                                                   |
| `goal`               | commissions, planning, projects, quoting, records, reporting, seller-relations, seller-success, sourcing, sustainability                                                                                                                                                                                                                                                                         |
| `incident`           | facilities, helpdesk, integrations, quality, records                                                                                                                                                                                                                                                                                                                                             |
| `policy`             | cross-border, helpdesk, identity, personalization, quality, records, reporting, returns-center, rewards, seller-success, trust-safety                                                                                                                                                                                                                                                            |
| `price-list`         | contract-pricing, planning, quoting, records                                                                                                                                                                                                                                                                                                                                                     |
| `project`            | projects, records                                                                                                                                                                                                                                                                                                                                                                                |
| `rate-card`          | commissions, records, rentals, shipping-desk, treasury                                                                                                                                                                                                                                                                                                                                           |
| `release`            | integrations, merchandising, records, rules-engine                                                                                                                                                                                                                                                                                                                                               |
| `rental`             | records, rentals                                                                                                                                                                                                                                                                                                                                                                                 |
| `report`             | identity, quality, records, reporting, rules-engine, seller-relations, sustainability, trust-safety                                                                                                                                                                                                                                                                                              |
| `reward`             | records, rewards                                                                                                                                                                                                                                                                                                                                                                                 |
| `role`               | helpdesk, identity, organization, records, reporting                                                                                                                                                                                                                                                                                                                                             |
| `subscription`       | records, recurring                                                                                                                                                                                                                                                                                                                                                                               |
| `sync-run`           | catalog-ops, identity, integrations, records                                                                                                                                                                                                                                                                                                                                                     |

<!-- /entities -->

## What a change reaches

How many parts depend on these, directly or through others. The app depends on all of them, so it isn't counted. `nx affected` goes by whole libraries, so it tests more than that.

<!-- reach -->

| Part                          | Depended on by |
| ----------------------------- | -------------: |
| `core/api/data-access`        |              0 |
| `core/kinds/ui`               |          1,024 |
| `core/reporting/ui`           |            892 |
| `entities/listing/ui`         |            190 |
| `entities/order/data-access`  |            282 |
| `purchase/bag/data-access`    |              9 |
| `listing/reviews/data-access` |              7 |

<!-- /reach -->

## Every connection

These are examples to build against, not a limit. Layouts can place any widget anywhere.

<!-- links -->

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
| fits mine           | `product/compatibility`        | `listing/details`        |
| your price          | `business/agreed-prices`       | `listing/pricing`        |
| stock in stores     | `stores/store-stock`           | `listing/availability`   |
| recall notice       | `compliance/recalls`           | `listing/details`        |
| live sale           | `saleroom/live`                | `purchase/auctions`      |
| next stop           | `fleet/my-tour`                | `orders/delivery`        |
| my next shift       | `staff/today`                  | `account/profile`        |
| live now            | `live/home`                    | `discovery/landing`      |
| running contest     | `marketing/contests`           | `discovery/landing`      |
| continue learning   | `learning/home`                | `selling/overview`       |
| papers to sign      | `documents/home`               | `account/profile`        |

### Actions

| Action             | Started in                | Handled by                    |
| ------------------ | ------------------------- | ----------------------------- |
| bag.add            | `listing/details`         | `purchase/bag`                |
| bag.add            | `discovery/deals`         | `purchase/bag`                |
| saved.toggle       | `listing/details`         | `discovery/saved`             |
| saved.toggle       | `search/results`          | `discovery/saved`             |
| search.save        | `search/results`          | `search/saved-searches`       |
| search.save        | `discovery/categories`    | `search/saved-searches`       |
| compare.toggle     | `listing/details`         | `discovery/compare`           |
| offer.start        | `listing/details`         | `purchase/offers`             |
| checkout.start     | `purchase/offers`         | `purchase/checkout`           |
| message.open       | `communication/inbox`     | `communication/messages`      |
| checkout.start     | `communication/messages`  | `purchase/checkout`           |
| message.start      | `listing/details`         | `communication/messages`      |
| message.start      | `listing/sellers`         | `communication/messages`      |
| message.start      | `orders/history`          | `communication/messages`      |
| message.start      | `selling/sales`           | `communication/messages`      |
| report.start       | `listing/details`         | `communication/abuse-reports` |
| report.start       | `community/forums`        | `communication/abuse-reports` |
| return.start       | `communication/assistant` | `orders/returns`              |
| sign-in.start      | `purchase/auctions`       | `account/access`              |
| sign-in.start      | `purchase/checkout`       | `account/access`              |
| sign-in.start      | `discovery/saved`         | `account/access`              |
| boost.start        | `selling/inventory`       | `advertising/boosts`          |
| review.write       | `orders/history`          | `listing/reviews`             |
| review.helped      | `listing/reviews`         | `listing/reviews`             |
| question.helped    | `listing/questions`       | `listing/questions`           |
| question.ask       | `listing/questions`       | `listing/questions`           |
| insurance.quote    | `orders/handover`         | `services/insurance`          |
| transport.quote    | `purchase/checkout`       | `services/transport`          |
| valuation.start    | `selling/editor`          | `services/valuation`          |
| boost.start        | `insights/visibility`     | `advertising/boosts`          |
| repricing.start    | `insights/benchmarks`     | `selling/repricing`           |
| sign-in.start      | `purchase/offers`         | `account/access`              |
| sign-in.start      | `listing/questions`       | `account/access`              |
| identity.confirm   | `earnings/payouts`        | `account/access`              |
| company.switch     | `selling/overview`        | `account/access`              |
| checkout.start     | `purchase/bag`            | `purchase/checkout`           |
| checkout.start     | `purchase/auctions`       | `purchase/checkout`           |
| checkout.start     | `purchase/reservations`   | `purchase/checkout`           |
| guest-order.open   | `communication/inbox`     | `purchase/checkout`           |
| bag.add            | `blocks/ads`              | `purchase/bag`                |
| bag.add            | `business/order-lists`    | `purchase/bag`                |
| bag.add            | `business/quick-order`    | `purchase/bag`                |
| requisition.start  | `listing/details`         | `business/requisitions`       |
| message.start      | `customers/timelines`     | `communication/messages`      |
| trade-in.start     | `listing/details`         | `repairs/trade-in`            |
| consignment.start  | `selling/onboarding`      | `saleroom/consignments`       |
| absentee-bid.start | `purchase/auctions`       | `saleroom/absentee-bids`      |
| task.start         | `compliance/audits`       | `staff/tasks`                 |
| quote.start        | `listing/details`         | `product/requests`            |
| requisition.start  | `product/requests`        | `business/requisitions`       |
| bag.add            | `live/room`               | `purchase/bag`                |
| media.pick         | `marketing/campaigns`     | `content/media`               |
| widget.pick        | `content/page-builder`    | `studio/widget-library`       |
| sign.start         | `purchase/contracts`      | `documents/signing`           |

### Topics

| Topic                    | Pushed by                       | Listened to by                  |
| ------------------------ | ------------------------------- | ------------------------------- |
| bag.item-added           | `purchase/bag`                  | `discovery/recommendations`     |
| offer.received           | `purchase/offers`               | `selling/offers-received`       |
| offer.accepted           | `selling/offers-received`       | `purchase/offers`               |
| auction.outbid           | `purchase/auctions`             | `communication/inbox`           |
| auction.won              | `purchase/auctions`             | `communication/inbox`           |
| auction.lost             | `purchase/auctions`             | `communication/inbox`           |
| auction.ended            | `purchase/auctions`             | `communication/inbox`           |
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
| message.received         | `communication/messages`        | `communication/inbox`           |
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
| goods.received           | `warehouse/receiving`           | `purchasing/purchase-orders`    |
| order.packed             | `warehouse/packing`             | `orders/delivery`               |
| order.placed             | `purchase/checkout`             | `warehouse/picking`             |
| return.checked           | `warehouse/returned-goods`      | `orders/refunds`                |
| parcel.delivered         | `fleet/my-tour`                 | `orders/delivery`               |
| delivery.failed          | `fleet/my-tour`                 | `fleet/failed-deliveries`       |
| stock.low                | `warehouse/stock`               | `purchasing/reordering`         |
| purchase.approved        | `purchasing/approvals`          | `purchasing/purchase-orders`    |
| bill.checked             | `purchasing/supplier-bills`     | `finance/payables`              |
| till.closed              | `stores/tills`                  | `finance/ledger`                |
| budget.exceeded          | `finance/budgets`               | `purchasing/approvals`          |
| item.approved            | `product-data/approvals`        | `selling/inventory`             |
| recall.started           | `compliance/recalls`            | `communication/inbox`           |
| recall.started           | `compliance/recalls`            | `warehouse/stock`               |
| requisition.approved     | `business/approvals`            | `business/requisitions`         |
| task.assigned            | `staff/tasks`                   | `communication/inbox`           |
| shift.offered            | `staff/swaps`                   | `communication/inbox`           |
| repair.finished          | `repairs/jobs`                  | `communication/inbox`           |
| lot.sold                 | `saleroom/live`                 | `saleroom/settlement`           |
| sale.settled             | `saleroom/settlement`           | `finance/receivables`           |
| goodwill.offered         | `customers/goodwill`            | `communication/inbox`           |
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

<!-- /links -->
