# Later

What the plan has but we don't build for now. Nothing in the app depends on these parts. A market that names one of their widgets or pages just doesn't show it.

An area, domain or entity of [`tools/map/map.json`](../tools/map/map.json) waits when it has `"later": true`, and single parts wait in `laterPages` and `laterWidgets`. The lists below come from there.

## What is written already

The branch `later/company-behind-the-shop` has the entities document, company, shift, supplier, storage-place, stock-item and purchase-order, each with made-up data. Run `npm run libraries` and `npm run map` there first.

- The server has no rules for them yet, so it doesn't answer for them at all. Write those in `ENTITY_RULES` before anything shows them.
- A document says who may read it (`visibility`), but the server doesn't check that yet. Until it does, a rule for documents would show contracts to people they aren't for.
- `team/company-all` has fuller first versions, such as tasks for the warehouse and credit limits of companies.

## How to pick one up

1. Remove `"later": true` from the area or domain in [`tools/map/map.json`](../tools/map/map.json). Start with the domains under "Needs first". If only some domains of an area should come back, mark the others. Remove it from the entities the area needs too, and build those first.
2. Run `npm run map`. It checks the plan and says what is missing.
3. Say what its widgets show, in `tools/generate/areas/widgets/<area>.mjs`. [The generator](../tools/generate/README.md) explains how, and `listing.mjs` is a good example. Families, stores and texts work as in the areas that exist.
4. Run `npm run generate -- services/` (or another area or domain), then `npm run libraries`, which makes the app know the new libraries.
5. Add German and Spanish texts in `libs/server/texts/src/lib`, in the file of the area. A test names those that are missing.
6. Place the new widgets and pages in the markets that should have them, in `libs/server/markets`, and connect what waits for the area. The connections are listed below and come back into the plan by themselves.
7. Run `npx nx affected -t lint test build` and `npx nx test-browser marketplace`.

One domain after the other works best, each with a commit of its own.

<!-- map -->

| Area                            | Domains | Pages | Widgets |
| ------------------------------- | ------: | ----: | ------: |
| [`community`](#community)       |       2 |     4 |       2 |
| [`warehouse`](#warehouse)       |      10 |    22 |       9 |
| [`fleet`](#fleet)               |      10 |    22 |       8 |
| [`stores`](#stores)             |      10 |    21 |       8 |
| [`purchasing`](#purchasing)     |      10 |    22 |       9 |
| [`product-data`](#product-data) |      10 |    21 |       7 |
| [`customers`](#customers)       |      10 |    22 |       7 |
| [`finance`](#finance)           |      10 |    21 |      10 |
| [`business`](#business)         |       9 |    17 |       8 |
| [`compliance`](#compliance)     |      10 |    24 |       8 |
| [`staff`](#staff)               |      10 |    22 |       8 |
| [`repairs`](#repairs)           |      10 |    20 |       8 |
| [`saleroom`](#saleroom)         |      10 |    23 |       8 |
| [`content`](#content)           |       4 |     9 |       1 |
| [`marketing`](#marketing)       |      13 |    37 |      10 |
| [`company-site`](#company-site) |      10 |    24 |       7 |
| [`developers`](#developers)     |       4 |     8 |       1 |
| [`automation`](#automation)     |       4 |     9 |       1 |
| [`learning`](#learning)         |      10 |    21 |       6 |
| [`documents`](#documents)       |      10 |    24 |       3 |
| [`live`](#live)                 |      10 |    18 |       5 |
| [`venues`](#venues)             |       6 |    14 |       1 |

## Community

Meet others with the same interest. 2 of its 5 domains are left out, the others exist.

| Domain    | Pages                 | Widgets       | Needs first |
| --------- | --------------------- | ------------- | ----------- |
| `groups`  | groups, group         | group card    | `members`   |
| `experts` | ask an expert, expert | expert answer | `members`   |

Works with entities that don't wait: `user`, `question`.

Connections that wait for it:

- `listing/questions` shows "expert answer" from `community/experts`

## Warehouse

Keep goods and get them out of the door. The whole area is left out.

| Domain           | Pages                                          | Widgets          | Needs first       |
| ---------------- | ---------------------------------------------- | ---------------- | ----------------- |
| `today`          | warehouse today                                | warehouse load   |                   |
| `receiving`      | expected deliveries, receive a delivery        | arrivals today   | `stock`           |
| `places`         | storage places, storage place, warehouse plan  | free space       |                   |
| `stock`          | stock, stock item, correct the stock           | running low      | `places`          |
| `movements`      | stock movements, move goods                    |                  | `stock`           |
| `picking`        | pick lists, pick a list                        | waiting picks    | `stock`           |
| `packing`        | orders to pack, pack an order                  | packed today     |                   |
| `dispatch`       | loading dock, hand over to a carrier           | next pickups     | `packing`         |
| `stocktaking`    | stock counts, count a place, count differences | last count       | `places`, `stock` |
| `returned-goods` | returned parcels, check a returned item        | returns to check | `stock`           |

Works with entities that don't wait: `task`, `order`, `shipment`, `claim`.

Needs entities that wait too: `stock-item`, `purchase-order`, `storage-place`, `stock-movement`.

Connections that wait for it:

- `warehouse/receiving` tells `purchasing/purchase-orders` about `goods.received`
- `warehouse/packing` tells `orders/delivery` about `order.packed`
- `purchase/checkout` tells `warehouse/picking` about `order.placed`
- `warehouse/returned-goods` tells `orders/refunds` about `return.checked`
- `warehouse/stock` tells `purchasing/reordering` about `stock.low`
- `compliance/recalls` tells `warehouse/stock` about `recall.started`

## Fleet

Bring it to the customer with vehicles of your own. The whole area is left out.

| Domain              | Pages                                               | Widgets               | Needs first           |
| ------------------- | --------------------------------------------------- | --------------------- | --------------------- |
| `today`             | deliveries today                                    | drivers on the road   |                       |
| `routes`            | routes, route, plan a route                         | late stops            | `drivers`, `vehicles` |
| `my-tour`           | my tour, stop, proof of delivery                    | next stop             |                       |
| `drivers`           | drivers, driver                                     |                       |                       |
| `vehicles`          | vehicles, vehicle, add a vehicle                    | vehicles off the road |                       |
| `maintenance`       | maintenance plan, report a defect                   | next inspections      | `vehicles`            |
| `delivery-areas`    | delivery areas, delivery area, draw a delivery area |                       |                       |
| `time-windows`      | time windows, edit time windows                     | bookable times        | `delivery-areas`      |
| `failed-deliveries` | failed deliveries, try again                        | failed today          | `routes`              |
| `costs`             | cost per delivery                                   | delivery cost trend   |                       |

Works with entities that don't wait: `shipment`, `user`, `task`, `metric`.

Needs entities that wait too: `route`, `shift`, `vehicle`, `delivery-area`.

Connections that wait for it:

- `fleet/my-tour` tells `orders/delivery` about `parcel.delivered`
- `fleet/my-tour` tells `fleet/failed-deliveries` about `delivery.failed`
- `orders/delivery` shows "next stop" from `fleet/my-tour`

## Stores

Sell across the counter. The whole area is left out.

| Domain            | Pages                                     | Widgets           | Needs first |
| ----------------- | ----------------------------------------- | ----------------- | ----------- |
| `today`           | store today                               | store sales       |             |
| `directory`       | stores, store, edit a store               | store status      |             |
| `counter`         | counter, take a payment, receipt          | last receipts     | `tills`     |
| `tills`           | tills, till, close the till               | cash difference   | `directory` |
| `pickup-desk`     | orders to pick up, hand over an order     | waiting pickups   |             |
| `counter-returns` | returns at the counter, take back an item |                   | `tills`     |
| `store-stock`     | stock in this store, ask another store    | stock in stores   | `directory` |
| `appointments`    | store appointments, store appointment     | next appointments |             |
| `price-tags`      | price tags, print price tags              |                   |             |
| `comparison`      | stores compared                           | best stores       | `directory` |

Works with entities that don't wait: `store`, `order`, `payment`, `listing`, `claim`, `booking`, `metric`.

Needs entities that wait too: `till`, `stock-item`.

Connections that wait for it:

- `stores/tills` tells `finance/ledger` about `till.closed`
- `listing/availability` shows "stock in stores" from `stores/store-stock`

## Purchasing

Buy what gets sold. The whole area is left out.

| Domain             | Pages                                                 | Widgets                  | Needs first       |
| ------------------ | ----------------------------------------------------- | ------------------------ | ----------------- |
| `today`            | purchasing today                                      | open purchase orders     |                   |
| `suppliers`        | suppliers, supplier, add a supplier                   | supplier card            |                   |
| `supplier-prices`  | supplier prices, compare suppliers                    | price changes            | `suppliers`       |
| `purchase-orders`  | purchase orders, purchase order, order goods          | late deliveries          | `suppliers`       |
| `reordering`       | what to reorder, reorder rules                        | reorder suggestions      | `purchase-orders` |
| `approvals`        | purchases to approve, approve a purchase              | purchases to approve     | `purchase-orders` |
| `supplier-bills`   | supplier bills, check a supplier bill                 | bills to check           | `purchase-orders` |
| `complaints`       | complaints to suppliers, complaint, file a complaint  |                          | `suppliers`       |
| `agreements`       | supply agreements, supply agreement, add an agreement | agreements that end soon | `suppliers`       |
| `supplier-quality` | supplier quality                                      | supplier score           | `suppliers`       |

Works with entities that don't wait: `task`, `invoice`, `case`, `metric`.

Needs entities that wait too: `purchase-order`, `supplier`, `supplier-price`, `stock-item`, `document`.

Connections that wait for it:

- `warehouse/receiving` tells `purchasing/purchase-orders` about `goods.received`
- `warehouse/stock` tells `purchasing/reordering` about `stock.low`
- `purchasing/approvals` tells `purchasing/purchase-orders` about `purchase.approved`
- `purchasing/supplier-bills` tells `finance/payables` about `bill.checked`
- `finance/budgets` tells `purchasing/approvals` about `budget.exceeded`

## Product-data

Say the right thing about every product. The whole area is left out.

| Domain            | Pages                                        | Widgets                  | Needs first |
| ----------------- | -------------------------------------------- | ------------------------ | ----------- |
| `today`           | product data today                           | completeness of products |             |
| `items`           | items, item, edit an item                    | recently changed items   |             |
| `missing-details` | missing details, fill in details             | missing details          | `items`     |
| `translations`    | items to translate, translate an item        | translation progress     | `items`     |
| `pictures`        | item pictures, assign pictures               | items without pictures   | `items`     |
| `item-groups`     | item groups, item group, build an item group |                          | `items`     |
| `related-items`   | related items, relate items                  |                          | `items`     |
| `approvals`       | items to approve, approve an item            | items to approve         | `items`     |
| `duplicates`      | possible duplicates, merge items             |                          | `items`     |
| `outlets`         | where items appear, outlet rules             | outlet errors            | `items`     |

Works with entities that don't wait: `item`, `task`, `media-asset`, `source-connection`.

Connections that wait for it:

- `product-data/approvals` tells `selling/inventory` about `item.approved`

## Customers

Know customers and look after them. The whole area is left out.

| Domain         | Pages                                   | Widgets             | Needs first |
| -------------- | --------------------------------------- | ------------------- | ----------- |
| `today`        | customers today                         | new customers       |             |
| `timelines`    | customers, customer timeline            | customer summary    |             |
| `segments`     | segments, segment, build a segment      | segment size        |             |
| `follow-ups`   | follow-ups, plan a follow-up            | follow-ups due      | `timelines` |
| `calls`        | call list, log a call                   |                     | `timelines` |
| `win-back`     | customers at risk, win a customer back  | customers at risk   | `segments`  |
| `key-accounts` | key accounts, key account, account plan | key account health  |             |
| `goodwill`     | goodwill, offer goodwill                | goodwill this month | `timelines` |
| `portfolios`   | my customers, hand over customers       |                     | `timelines` |
| `letters`      | letters, letter, write a letter         |                     | `timelines` |

Works with entities that don't wait: `user`, `task`, `order`, `conversation`, `segment`, `promotion`.

Needs entities that wait too: `company`, `document`.

Connections that wait for it:

- `customers/goodwill` tells `communication/inbox` about `goodwill.offered`
- `customers/timelines` starts `message.start` in `communication/messages`

## Finance

Know what is owed, paid and left. The whole area is left out.

| Domain          | Pages                               | Widgets            | Needs first   |
| --------------- | ----------------------------------- | ------------------ | ------------- |
| `today`         | finance today                       | cash position      |               |
| `ledger`        | ledger, ledger entry, book an entry | latest entries     | `accounts`    |
| `accounts`      | ledger accounts, ledger account     | account balance    |               |
| `bank-matching` | bank transactions, match a payment  | unmatched payments | `ledger`      |
| `receivables`   | open invoices, open invoice         | overdue invoices   |               |
| `reminders`     | payment reminders, send reminders   | reminders to send  | `receivables` |
| `payables`      | bills to pay, pay bills             | bills due          | `ledger`      |
| `month-end`     | closing checklist, close the month  | closing progress   | `ledger`      |
| `tax-returns`   | tax returns, tax return             | next tax return    | `ledger`      |
| `budgets`       | budgets, budget, plan a budget      | budget used        |               |

Works with entities that don't wait: `invoice`, `task`, `metric`.

Needs entities that wait too: `ledger-entry`, `bank-transaction`, `ledger-account`, `supplier`, `document`, `budget`.

Connections that wait for it:

- `purchasing/supplier-bills` tells `finance/payables` about `bill.checked`
- `stores/tills` tells `finance/ledger` about `till.closed`
- `finance/budgets` tells `purchasing/approvals` about `budget.exceeded`
- `saleroom/settlement` tells `finance/receivables` about `sale.settled`

## Business

Buy for a company. The whole area is left out.

| Domain          | Pages                                                     | Widgets              | Needs first    |
| --------------- | --------------------------------------------------------- | -------------------- | -------------- |
| `today`         | company purchasing                                        | company spending     |                |
| `requisitions`  | purchase requests, purchase request, ask to buy something | my purchase requests | `cost-centers` |
| `approvals`     | requests to approve, approval rules                       | requests to approve  | `requisitions` |
| `team-budgets`  | team budgets, team budget, set a team budget              | budget left          | `cost-centers` |
| `order-lists`   | order lists, order list, edit an order list               | reorder in one step  |                |
| `quick-order`   | quick order                                               | quick order          |                |
| `agreed-prices` | agreed prices                                             | your price           |                |
| `cost-centers`  | cost centers, edit a cost center                          |                      |                |
| `spending`      | spending report                                           | spending by team     | `cost-centers` |

Works with entities that don't wait: `order`, `listing`, `collection`, `price`, `metric`.

Needs entities that wait too: `company`, `requisition`, `budget`.

Connections that wait for it:

- `business/approvals` tells `business/requisitions` about `requisition.approved`
- `business/order-lists` starts `bag.add` in `purchase/bag`
- `business/quick-order` starts `bag.add` in `purchase/bag`
- `listing/details` starts `requisition.start` in `business/requisitions`
- `listing/pricing` shows "your price" from `business/agreed-prices`
- `product/requests` starts `requisition.start` in `business/requisitions`

## Compliance

Keep the rules, and be able to prove it. The whole area is left out.

| Domain             | Pages                                                 | Widgets              | Needs first |
| ------------------ | ----------------------------------------------------- | -------------------- | ----------- |
| `today`            | compliance today                                      | open duties          |             |
| `recalls`          | recalls, recall, start a recall                       | recall notice        |             |
| `privacy-requests` | privacy requests, privacy request                     | privacy requests due |             |
| `records`          | records, record, keep a record                        |                      |             |
| `retention`        | retention rules, edit a retention rule                | records to delete    | `records`   |
| `product-safety`   | safety checks, check an item                          | missing certificates | `records`   |
| `name-checks`      | name checks, name check                               | hits to check        |             |
| `data-incidents`   | data incidents, data incident, report a data incident |                      |             |
| `policies`         | policies, policy, confirm a policy                    | policies to confirm  |             |
| `audits`           | audits, audit, prepare an audit                       | next audit           | `records`   |

Works with entities that don't wait: `task`, `item`, `case`, `user`.

Needs entities that wait too: `recall`, `document`.

Connections that wait for it:

- `compliance/recalls` tells `communication/inbox` about `recall.started`
- `compliance/recalls` tells `warehouse/stock` about `recall.started`
- `compliance/audits` starts `task.start` in `staff/tasks`
- `listing/details` shows "recall notice" from `compliance/recalls`

## Staff

Plan the work and look after the team. The whole area is left out.

| Domain       | Pages                               | Widgets             | Needs first |
| ------------ | ----------------------------------- | ------------------- | ----------- |
| `today`      | my work day                         | my next shift       |             |
| `shifts`     | shift plan, shift, plan a shift     | open shifts         |             |
| `swaps`      | shifts to swap, offer a shift       |                     | `shifts`    |
| `time-clock` | my hours, correct my hours          | clock in            | `shifts`    |
| `absences`   | absences, absence, ask for time off | days off left       |             |
| `training`   | courses, course                     | training due        |             |
| `tasks`      | my tasks, task, hand out a task     | my tasks            |             |
| `handbook`   | handbook, handbook page             |                     |             |
| `colleagues` | colleagues, colleague               | who is here         | `shifts`    |
| `first-days` | first days, first days plan         | first days progress | `tasks`     |

Works with entities that don't wait: `task`, `user`.

Needs entities that wait too: `shift`, `time-entry`, `absence`, `training`, `document`.

Connections that wait for it:

- `staff/tasks` tells `communication/inbox` about `task.assigned`
- `staff/swaps` tells `communication/inbox` about `shift.offered`
- `compliance/audits` starts `task.start` in `staff/tasks`
- `account/profile` shows "my next shift" from `staff/today`

## Repairs

Fix it, grade it and sell it again. The whole area is left out.

| Domain         | Pages                                     | Widgets              | Needs first |
| -------------- | ----------------------------------------- | -------------------- | ----------- |
| `today`        | workshop today                            | workshop load        |             |
| `intake`       | items taken in, take in an item           | waiting items        |             |
| `grading`      | items to grade, grade an item             | grades this month    | `intake`    |
| `jobs`         | repairs, repair, work on a repair         | repair status        |             |
| `estimates`    | repair estimates, estimate a repair       | estimates to approve | `jobs`      |
| `spare-parts`  | spare parts, order a spare part           | missing parts        | `jobs`      |
| `final-checks` | items to check, final check               |                      | `jobs`      |
| `resale`       | ready to sell, put it up for sale         | resale value         | `grading`   |
| `trade-in`     | trade in an item, my trade-ins            | trade-in value       |             |
| `recycling`    | items to recycle, hand over for recycling |                      | `grading`   |

Works with entities that don't wait: `task`, `listing`, `quote`.

Needs entities that wait too: `repair`, `stock-item`.

Connections that wait for it:

- `repairs/jobs` tells `communication/inbox` about `repair.finished`
- `listing/details` starts `trade-in.start` in `repairs/trade-in`

## Saleroom

Run auctions in a room and online. The whole area is left out.

| Domain          | Pages                                            | Widgets                | Needs first             |
| --------------- | ------------------------------------------------ | ---------------------- | ----------------------- |
| `today`         | saleroom today                                   | next sale              |                         |
| `sales`         | auction sales, auction sale, plan a sale         | sale countdown         |                         |
| `consignments`  | consignments, consignment, take in a consignment | consignments to answer |                         |
| `lots`          | lots, lot, describe a lot                        | lots without pictures  | `sales`, `consignments` |
| `catalogs`      | sale catalogs, sale catalog                      | catalog preview        | `sales`                 |
| `bidders`       | bidders, bidder, register to bid                 | bidders to approve     |                         |
| `live`          | live saleroom, auctioneer desk                   | live sale              | `lots`, `bidders`       |
| `absentee-bids` | absentee bids, leave a bid                       |                        | `lots`, `bidders`       |
| `settlement`    | sale results, settle a lot                       | sale total             | `lots`                  |
| `unsold`        | unsold lots, offer after the sale                |                        | `lots`                  |

Works with entities that don't wait: `user`, `listing`, `bid`, `invoice`, `offer`.

Needs entities that wait too: `auction-sale`, `lot`, `consignment`, `bidder`.

Connections that wait for it:

- `saleroom/live` tells `saleroom/settlement` about `lot.sold`
- `saleroom/settlement` tells `finance/receivables` about `sale.settled`
- `selling/onboarding` starts `consignment.start` in `saleroom/consignments`
- `purchase/auctions` starts `absentee-bid.start` in `saleroom/absentee-bids`
- `purchase/auctions` shows "live sale" from `saleroom/live`

## Content

Create, translate and publish what people read and see. 4 of its 14 domains are left out, the others exist.

| Domain          | Pages                                   | Widgets    | Needs first |
| --------------- | --------------------------------------- | ---------- | ----------- |
| `surveys`       | surveys, survey builder, survey results |            | `forms`     |
| `social-posts`  | social posts, write a social post       | next posts | `media`     |
| `content-types` | content types, content type editor      |            | `forms`     |
| `print`         | print layouts, print editor             |            | `media`     |

Works with entities that don't wait: `form`, `article`, `media-asset`.

Needs entities that wait too: `document`.

## Marketing

Win customers and bring them back. 13 of its 14 domains are left out, the others exist.

| Domain              | Pages                                                | Widgets                                        | Needs first |
| ------------------- | ---------------------------------------------------- | ---------------------------------------------- | ----------- |
| `plan`              | marketing calendar, marketing budget                 | running campaigns                              |             |
| `landing-pages`     | landing pages, landing page, landing page editor     |                                                | `campaigns` |
| `newsletters`       | newsletters, newsletter, write a newsletter          | newsletter result                              | `campaigns` |
| `customer-journeys` | customer journeys, journey canvas, journey result    |                                                | `campaigns` |
| `coupons`           | coupon codes, coupon, create coupons                 | coupons used                                   |             |
| `contests`          | contests, contest, set up a contest, take part       | running contest                                |             |
| `launches`          | product launches, launch room, plan a launch         | launch countdown                               |             |
| `partners`          | partner program, partners, partner, become a partner | partner link                                   |             |
| `creators`          | creators, creator, creator brief                     |                                                | `partners`  |
| `recommendations`   | recommendation rules, recommendation editor          |                                                |             |
| `spin-and-win`      | games, game editor                                   | wheel of offers, scratch card, advent calendar |             |
| `price-comparison`  | product feeds, feed editor, feed errors              | feed health                                    |             |
| `brand-kit`         | brand kit, brand guidelines                          |                                                |             |

Works with entities that don't wait: `marketing-campaign`, `article`, `message-template`, `segment`, `promotion`, `user`, `item`, `media-asset`, `listing`, `source-connection`.

Needs entities that wait too: `partner`.

Connections that wait for it:

- `marketing/contests` tells `communication/inbox` about `contest.won`
- `discovery/landing` shows "running contest" from `marketing/contests`

## Company-site

Tell the world who the company is. 10 of its 14 domains are left out, the others exist.

| Domain              | Pages                                     | Widgets            | Needs first       |
| ------------------- | ----------------------------------------- | ------------------ | ----------------- |
| `applications`      | applicants, applicant, hiring board       | new applicants     | `careers`, `home` |
| `investors`         | investors, financial reports, share price | share price        | `home`            |
| `responsibility`    | responsibility, footprint calculator      | climate progress   | `home`            |
| `product-tour`      | product tour, features, feature           | feature finder     | `home`            |
| `pricing`           | pricing, price calculator                 | plan advice        | `home`            |
| `customers-stories` | customer stories, customer story          | story of the week  | `home`            |
| `partners`          | find a partner, partner profile           |                    | `home`            |
| `trust`             | trust center, security questions          | service status now | `home`            |
| `locations`         | offices, office                           |                    | `home`            |
| `contact`           | contact, talk to sales, book a demo       |                    | `home`            |

Works with entities that don't wait: `job-application`, `job`, `user`, `metric`, `article`, `price`, `store`, `booking`.

Needs entities that wait too: `document`, `partner`.

Connections that wait for it:

- `company-site/careers` tells `company-site/applications` about `application.received`

## Developers

Build on top of the platform. 4 of its 12 domains are left out, the others exist.

| Domain                 | Pages                                   | Widgets       | Needs first |
| ---------------------- | --------------------------------------- | ------------- | ----------- |
| `api-explorer`         | api explorer, endpoint                  | try a request |             |
| `app-review`           | apps to review, app review              |               |             |
| `sandbox`              | sandbox, test data                      |               |             |
| `widgets-for-websites` | website widgets, website widget builder |               |             |

Works with entities that don't wait: `api-key`, `app`, `listing`.

## Automation

Let routine work happen by itself. 4 of its 10 domains are left out, the others exist.

| Domain            | Pages                                                  | Widgets   | Needs first               |
| ----------------- | ------------------------------------------------------ | --------- | ------------------------- |
| `schedules`       | schedules, schedule editor                             | next runs | `workflows`               |
| `decision-tables` | decision tables, decision table editor                 |           | `workflows`               |
| `data-flows`      | data flows, data flow editor                           |           | `connectors`, `workflows` |
| `robots`          | assistants at work, assistant setup, try the assistant |           | `workflows`               |

Works with entities that don't wait: `workflow`, `source-connection`.

## Learning

Teach sellers, staff and customers. The whole area is left out.

| Domain          | Pages                                            | Widgets             | Needs first |
| --------------- | ------------------------------------------------ | ------------------- | ----------- |
| `home`          | learning home                                    | continue learning   |             |
| `catalog`       | all courses, course page                         | course tip          |             |
| `lessons`       | lesson                                           |                     | `catalog`   |
| `exercises`     | exercise, exercise result                        | question of the day | `lessons`   |
| `exams`         | exam, exam result                                |                     | `lessons`   |
| `certificates`  | my certificates, certificate check               |                     |             |
| `paths`         | learning paths, learning path                    | path progress       | `catalog`   |
| `webinars`      | webinars, webinar, webinar room                  | next webinar        |             |
| `course-editor` | course editor, lesson editor, question editor    |                     | `catalog`   |
| `groups`        | learning groups, learning group, assign a course | overdue courses     |             |

Works with entities that don't wait: `booking`, `media-asset`, `user`.

Needs entities that wait too: `course`, `course-progress`.

Connections that wait for it:

- `learning/exams` tells `learning/certificates` about `course.finished`
- `selling/overview` shows "continue learning" from `learning/home`

## Documents

Write, sign and keep contracts and papers. The whole area is left out.

| Domain        | Pages                                                   | Widgets                 | Needs first |
| ------------- | ------------------------------------------------------- | ----------------------- | ----------- |
| `home`        | documents home                                          | papers to sign          |             |
| `library`     | documents, document viewer, compare documents           |                         |             |
| `contracts`   | contracts, contract, contract editor                    | contracts that end soon | `library`   |
| `clauses`     | clauses, clause editor                                  |                         |             |
| `templates`   | document templates, template editor, fill in a template |                         | `clauses`   |
| `signing`     | sign, signing order, signing status                     | waiting for signature   | `library`   |
| `negotiation` | negotiation, suggest a change                           |                         | `contracts` |
| `data-rooms`  | data rooms, data room, set up a data room               |                         | `library`   |
| `scanning`    | scan papers, sort papers                                |                         | `library`   |
| `labels`      | label layouts, label designer                           |                         |             |

Works with entities that don't wait: `user`, `conversation`.

Needs entities that wait too: `document`, `company`.

Connections that wait for it:

- `documents/signing` tells `documents/contracts` about `document.signed`
- `purchase/contracts` starts `sign.start` in `documents/signing`
- `account/profile` shows "papers to sign" from `documents/home`

## Live

Sell and entertain in live shows. The whole area is left out.

| Domain         | Pages                              | Widgets      | Needs first |
| -------------- | ---------------------------------- | ------------ | ----------- |
| `home`         | live now                           | live now     |             |
| `shows`        | shows, show                        | next show    |             |
| `room`         | watch a show                       |              |             |
| `replays`      | replays, replay                    | best moments |             |
| `planning`     | my shows, plan a show, show script |              |             |
| `control-room` | control room, camera check         |              | `planning`  |
| `audience`     | audience questions, audience vote  | live vote    |             |
| `moderation`   | show moderation                    |              |             |
| `results`      | show results                       | show sales   |             |
| `hosts`        | hosts, host, become a host         |              |             |

Works with entities that don't wait: `listing`, `question`, `abuse-report`, `metric`, `user`.

Needs entities that wait too: `live-show`.

Connections that wait for it:

- `live/control-room` tells `communication/inbox` about `show.started`
- `live/room` starts `bag.add` in `purchase/bag`
- `discovery/landing` shows "live now" from `live/home`

## Venues

Plan events, sell places and let people in. 6 of its 14 domains are left out, the others exist.

| Domain        | Pages                                | Widgets       | Needs first |
| ------------- | ------------------------------------ | ------------- | ----------- |
| `guest-lists` | guest list, invite guests            |               | `events`    |
| `programs`    | program, program editor              | program today | `events`    |
| `speakers`    | speakers, speaker, call for talks    |               | `events`    |
| `crew`        | crew plan, crew briefing             |               | `events`    |
| `exhibitors`  | exhibitors, exhibitor, stand planner |               | `halls`     |
| `resale`      | tickets for resale, offer my ticket  |               | `events`    |

Works with entities that don't wait: `venue-event`, `user`, `task`, `ticket`, `price`.

Needs entities that wait too: `shift`, `company`.

## Parts of domains that exist

- `studio/notification-rules`: the page "rule editor"
- `studio/presets`: the page "preset editor"

<!-- /map -->
