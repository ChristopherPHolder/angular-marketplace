# The map

This is the plan the libraries are generated from. A library whose folder is missing in `libs` isn't built yet. What we thought of but don't build for now is in [Later](later.md).

One app that can become any marketplace and sell anything: sneakers, homes, concert tickets, groceries, tractors, or all of them at once. The backend sends a configuration that says what is sold, how it looks, which features exist and where the data comes from. Such a configuration is called a **market**.

This page is written by `npm run map` from [`tools/map/map.json`](../tools/map/map.json). Change the data, not the page.

## The main pieces

```mermaid
flowchart TB
  app["<b>App</b><br/>loads the market, knows every area"]
  subgraph areas["14 areas"]
    direction LR
    buying["<b>Buying</b><br/>discovery<br/>search<br/>listing<br/>purchase<br/>orders"]
    selling["<b>Selling</b><br/>selling<br/>insights"]
    everyone["<b>For everyone</b><br/>account<br/>communication<br/>blocks<br/>product"]
    market["<b>Running a market</b><br/>studio<br/>analytics<br/>operations"]
    platform["<b>Running the platform</b><br/>"]
    buying ~~~ selling ~~~ everyone ~~~ market ~~~ platform
  end
  entities["<b>Entities</b><br/>listing, order, user, seller and 27 more"]
  core["<b>Core</b><br/>configuration, widgets, notifications and 31 more"]
  base["<b>Design system</b> and <b>toolkit</b><br/>buttons, dialogs, money, dates"]
  sources["<b>Sources</b>, on the server<br/>16 outside systems"]
  app --> areas --> entities --> core --> base
  app --> sources --> entities
```

Arrows are imports. A layer may import any layer below it, never one above. **Areas never import each other**: they meet through entities, and through the widgets, actions and notifications in [the core](core.md). [Connections](connections.md) lists where they meet.

The groups only sort the areas by activity. They aren't kinds of user: the same person can buy and sell.

## How big it is

| Piece                                                       | Part of          | Domains |   Pages | Widgets | Libraries | Components |
| ----------------------------------------------------------- | ---------------- | ------: | ------: | ------: | --------: | ---------: |
| [`discovery`](#discovery)                                   | Buying           |      10 |      16 |      20 |        76 |        187 |
| [`search`](#search)                                         | Buying           |      11 |      13 |      28 |        84 |        168 |
| [`listing`](#listing)                                       | Buying           |      12 |      14 |      30 |        90 |        212 |
| [`purchase`](#purchase)                                     | Buying           |      12 |      21 |      22 |        90 |        184 |
| [`orders`](#orders)                                         | Buying           |      12 |      23 |      14 |        85 |        158 |
| [`selling`](#selling)                                       | Selling          |      14 |      30 |      18 |       104 |        204 |
| [`insights`](#insights)                                     | Selling          |      13 |      22 |      17 |        91 |        208 |
| [`account`](#account)                                       | For everyone     |      11 |      30 |      15 |        89 |        153 |
| [`communication`](#communication)                           | For everyone     |       8 |      15 |      12 |        59 |        123 |
| [`blocks`](#blocks)                                         | For everyone     |       9 |       0 |      38 |        57 |        138 |
| [`product`](#product)                                       | For everyone     |      13 |      16 |      50 |       115 |        267 |
| [`studio`](#studio)                                         | Running a market |      12 |      27 |      11 |        86 |        156 |
| [`analytics`](#analytics)                                   | Running a market |       2 |       3 |       3 |        14 |         33 |
| [`operations`](#operations)                                 | Running a market |       3 |       6 |       2 |        20 |         45 |
| [Entities](connections.md#entities)                         |                  |      31 |         |         |       153 |        110 |
| [Sources](white-label.md#sources-where-the-data-comes-from) |                  |      16 |         |         |        92 |            |
| [Core](core.md)                                             |                  |      34 |         |         |       113 |        107 |
| [Fields](components.md#fields)                              |                  |      35 |         |         |        35 |        245 |
| [Layouts](layouts.md)                                       |                  |       8 |         |         |        60 |        120 |
| [Interactions](layouts.md#interactions)                     |                  |         |         |         |        18 |            |
| Design system                                               |                  |         |         |         |        82 |        246 |
| Toolkit                                                     |                  |         |         |         |        12 |            |
| **Total**                                                   |                  | **266** | **236** | **280** | **1,625** |  **3,082** |

These libraries import each other 16,582 times, before counting the design system and toolkit. [Decision 13](decisions/0013-size.md) explains the target, and [Components](components.md) how the last column is counted.

| Type          | Libraries | Holds                                                      |
| ------------- | --------: | ---------------------------------------------------------- |
| `feature`     |       236 | A page, opened by a route                                  |
| `widget`      |       280 | A self-contained piece that a layout can place on any page |
| `ui`          |       382 | Presentational components                                  |
| `data-access` |       202 | State and API calls                                        |
| `testing`     |       194 | Fakes and sample data for the tests of other libraries     |
| `shell`       |       126 | A domain's routes                                          |
| `util`        |        77 | Types and plain functions                                  |
| `source`      |        92 | Fulfils one contract for one outside system, on the server |
| `contract`    |        36 | What the app needs from a source, as an interface          |

## Inside a domain

Folders follow `libs/<area>/<domain>/<library>`:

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

## Discovery

Find something worth looking at. The landing page is `/`. There is no separate "home": it is the first step of discovery, and its layout comes from the market.

```mermaid
flowchart LR
  discovery(["<b>discovery</b>"])
  discovery --- discovery_landing["<b>landing</b>"]
  discovery_landing --- discovery_landing_pages["landing"]:::pages
  discovery_landing_pages --- discovery_landing_widgets["trust strip<br/>market highlights<br/>newsletter signup"]:::widgets
  discovery --- discovery_categories["<b>categories</b>"]
  discovery_categories --- discovery_categories_pages["category index<br/>category"]:::pages
  discovery_categories_pages --- discovery_categories_widgets["category menu<br/>category grid<br/>breadcrumbs"]:::widgets
  discovery --- discovery_collections["<b>collections</b>"]
  discovery_collections --- discovery_collections_pages["collection index<br/>collection"]:::pages
  discovery_collections_pages --- discovery_collections_widgets["collection carousel<br/>collection grid"]:::widgets
  discovery --- discovery_recommendations["<b>recommendations</b>"]
  discovery_recommendations --- discovery_recommendations_pages["picked for you"]:::pages
  discovery_recommendations_pages --- discovery_recommendations_widgets["similar listings<br/>recently viewed<br/>bought together"]:::widgets
  discovery --- discovery_guides["<b>guides</b>"]
  discovery_guides --- discovery_guides_pages["guide index<br/>guide<br/>guide topic"]:::pages
  discovery_guides_pages --- discovery_guides_widgets["guide teaser<br/>related guides"]:::widgets
  discovery --- discovery_saved["<b>saved</b>"]
  discovery_saved --- discovery_saved_pages["favourites<br/>saved sellers"]:::pages
  discovery_saved_pages --- discovery_saved_widgets["favourites strip"]:::widgets
  discovery --- discovery_compare["<b>compare</b>"]
  discovery_compare --- discovery_compare_pages["compare"]:::pages
  discovery_compare_pages --- discovery_compare_widgets["compare tray"]:::widgets
  discovery --- discovery_deals["<b>deals</b>"]
  discovery_deals --- discovery_deals_pages["deals"]:::pages
  discovery_deals_pages --- discovery_deals_widgets["deal of the day<br/>deal countdown"]:::widgets
  discovery --- discovery_trends["<b>trends</b>"]
  discovery_trends --- discovery_trends_pages["trends"]:::pages
  discovery_trends_pages --- discovery_trends_widgets["trending now<br/>price index"]:::widgets
  discovery --- discovery_events["<b>events</b>"]
  discovery_events --- discovery_events_pages["event calendar<br/>event"]:::pages
  discovery_events_pages --- discovery_events_widgets["upcoming events"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Search

Look for something specific, in whichever way suits. Every way of searching ends in the same results. `wanted` turns search around: buyers post what they want and sellers answer.

```mermaid
flowchart LR
  search(["<b>search</b>"])
  search --- search_results["<b>results</b>"]
  search_results --- search_results_pages["results"]:::pages
  search_results_pages --- search_results_widgets["result list<br/>result map<br/>result gallery<br/>sort menu<br/>result grid<br/>result calendar<br/>result comparison<br/>grouped results<br/>no results"]:::widgets
  search --- search_query["<b>query</b>"]
  search_query --- search_query_pages["advanced search"]:::pages
  search_query_pages --- search_query_widgets["search bar<br/>suggestions<br/>recent searches<br/>spelling correction"]:::widgets
  search --- search_filters["<b>filters</b>"]
  search_filters --- search_filters_pages["all filters"]:::pages
  search_filters_pages --- search_filters_widgets["filter panel<br/>active filters<br/>quick filters<br/>price histogram"]:::widgets
  search --- search_map-search["<b>map-search</b>"]
  search_map-search --- search_map-search_pages["search on a map"]:::pages
  search_map-search_pages --- search_map-search_widgets["draw an area<br/>nearby listings<br/>location picker"]:::widgets
  search --- search_photo-search["<b>photo-search</b>"]
  search_photo-search --- search_photo-search_pages["search by photo"]:::pages
  search_photo-search_pages --- search_photo-search_widgets["photo search button"]:::widgets
  search --- search_voice-search["<b>voice-search</b>"]
  search_voice-search --- search_voice-search_widgets["voice search button"]:::widgets
  search --- search_chat-search["<b>chat-search</b>"]
  search_chat-search --- search_chat-search_pages["describe what you want"]:::pages
  search_chat-search_pages --- search_chat-search_widgets["search chat"]:::widgets
  search --- search_guided-search["<b>guided-search</b>"]
  search_guided-search --- search_guided-search_pages["help me choose"]:::pages
  search_guided-search_pages --- search_guided-search_widgets["finder teaser"]:::widgets
  search --- search_number-search["<b>number-search</b>"]
  search_number-search --- search_number-search_pages["look up by number"]:::pages
  search_number-search_pages --- search_number-search_widgets["number field"]:::widgets
  search --- search_saved-searches["<b>saved-searches</b>"]
  search_saved-searches --- search_saved-searches_pages["saved searches<br/>search alert"]:::pages
  search_saved-searches_pages --- search_saved-searches_widgets["save this search<br/>new matches"]:::widgets
  search --- search_wanted["<b>wanted</b>"]
  search_wanted --- search_wanted_pages["wanted ads<br/>wanted ad<br/>post a wanted ad"]:::pages
  search_wanted_pages --- search_wanted_widgets["wanted card"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Listing

Decide whether this is the one. The frame around whatever is sold. What only some products need, such as a floor plan or a size table, comes from `product`.

```mermaid
flowchart LR
  listing(["<b>listing</b>"])
  listing --- listing_details["<b>details</b>"]
  listing_details --- listing_details_pages["listing details<br/>listing preview"]:::pages
  listing_details_pages --- listing_details_widgets["gallery<br/>key facts<br/>description<br/>specifications<br/>documents<br/>share menu"]:::widgets
  listing --- listing_history["<b>history</b>"]
  listing_history --- listing_history_pages["listing history"]:::pages
  listing_history_pages --- listing_history_widgets["ownership timeline<br/>service records"]:::widgets
  listing --- listing_questions["<b>questions</b>"]
  listing_questions --- listing_questions_pages["all questions"]:::pages
  listing_questions_pages --- listing_questions_widgets["questions and answers<br/>ask a question"]:::widgets
  listing --- listing_reviews["<b>reviews</b>"]
  listing_reviews --- listing_reviews_pages["all reviews<br/>write a review"]:::pages
  listing_reviews_pages --- listing_reviews_widgets["rating summary<br/>review list<br/>review photos"]:::widgets
  listing --- listing_sellers["<b>sellers</b>"]
  listing_sellers --- listing_sellers_pages["seller profile<br/>seller directory"]:::pages
  listing_sellers_pages --- listing_sellers_widgets["seller card<br/>more from this seller<br/>seller badges"]:::widgets
  listing --- listing_pricing["<b>pricing</b>"]
  listing_pricing --- listing_pricing_pages["price guide"]:::pages
  listing_pricing_pages --- listing_pricing_widgets["price rating<br/>price history<br/>price alert"]:::widgets
  listing --- listing_viewings["<b>viewings</b>"]
  listing_viewings --- listing_viewings_pages["book a viewing<br/>viewing"]:::pages
  listing_viewings_pages --- listing_viewings_widgets["viewing slots<br/>viewing reminder"]:::widgets
  listing --- listing_media["<b>media</b>"]
  listing_media --- listing_media_pages["full-screen gallery"]:::pages
  listing_media_pages --- listing_media_widgets["video player<br/>360 view"]:::widgets
  listing --- listing_condition["<b>condition</b>"]
  listing_condition --- listing_condition_pages["condition report"]:::pages
  listing_condition_pages --- listing_condition_widgets["condition summary<br/>inspection badge"]:::widgets
  listing --- listing_availability["<b>availability</b>"]
  listing_availability --- listing_availability_widgets["stock level<br/>availability calendar"]:::widgets
  listing --- listing_variants["<b>variants</b>"]
  listing_variants --- listing_variants_widgets["variant picker"]:::widgets
  listing --- listing_location["<b>location</b>"]
  listing_location --- listing_location_pages["listing map"]:::pages
  listing_location_pages --- listing_location_widgets["map<br/>distance"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Purchase

Commit and pay. A market chooses how things are sold: at a fixed price, by offer, at auction or with a deposit. Its layout then places the matching widget.

```mermaid
flowchart LR
  purchase(["<b>purchase</b>"])
  purchase --- purchase_bag["<b>bag</b>"]
  purchase_bag --- purchase_bag_pages["bag"]:::pages
  purchase_bag_pages --- purchase_bag_widgets["buy box<br/>bag summary<br/>bag button<br/>saved for later"]:::widgets
  purchase --- purchase_offers["<b>offers</b>"]
  purchase_offers --- purchase_offers_pages["make an offer<br/>offer<br/>my offers"]:::pages
  purchase_offers_pages --- purchase_offers_widgets["offer button<br/>offer status"]:::widgets
  purchase --- purchase_auctions["<b>auctions</b>"]
  purchase_auctions --- purchase_auctions_pages["auction<br/>my bids"]:::pages
  purchase_auctions_pages --- purchase_auctions_widgets["bid box<br/>countdown<br/>bid history"]:::widgets
  purchase --- purchase_checkout["<b>checkout</b>"]
  purchase_checkout --- purchase_checkout_pages["checkout<br/>guest checkout<br/>confirmation"]:::pages
  purchase_checkout_pages --- purchase_checkout_widgets["order summary<br/>express checkout"]:::widgets
  purchase --- purchase_payments["<b>payments</b>"]
  purchase_payments --- purchase_payments_pages["payment methods<br/>add a payment method"]:::pages
  purchase_payments_pages --- purchase_payments_widgets["deposit<br/>installment picker"]:::widgets
  purchase --- purchase_vouchers["<b>vouchers</b>"]
  purchase_vouchers --- purchase_vouchers_pages["vouchers"]:::pages
  purchase_vouchers_pages --- purchase_vouchers_widgets["voucher field<br/>voucher banner"]:::widgets
  purchase --- purchase_gift-cards["<b>gift-cards</b>"]
  purchase_gift-cards --- purchase_gift-cards_pages["buy a gift card<br/>redeem a gift card"]:::pages
  purchase_gift-cards_pages --- purchase_gift-cards_widgets["gift card balance"]:::widgets
  purchase --- purchase_reservations["<b>reservations</b>"]
  purchase_reservations --- purchase_reservations_pages["reserve<br/>my reservations"]:::pages
  purchase_reservations_pages --- purchase_reservations_widgets["reserve button"]:::widgets
  purchase --- purchase_subscriptions["<b>subscriptions</b>"]
  purchase_subscriptions --- purchase_subscriptions_pages["subscriptions<br/>subscription"]:::pages
  purchase_subscriptions_pages --- purchase_subscriptions_widgets["subscribe and save"]:::widgets
  purchase --- purchase_escrow["<b>escrow</b>"]
  purchase_escrow --- purchase_escrow_pages["escrow status"]:::pages
  purchase_escrow_pages --- purchase_escrow_widgets["escrow explainer"]:::widgets
  purchase --- purchase_contracts["<b>contracts</b>"]
  purchase_contracts --- purchase_contracts_pages["sales contract<br/>sign a contract"]:::pages
  purchase_contracts_pages --- purchase_contracts_widgets["contract status"]:::widgets
  purchase --- purchase_taxes["<b>taxes</b>"]
  purchase_taxes --- purchase_taxes_widgets["tax estimate<br/>import duties"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Orders

Everything after paying.

```mermaid
flowchart LR
  orders(["<b>orders</b>"])
  orders --- orders_overview["<b>overview</b>"]
  orders_overview --- orders_overview_pages["my purchases"]:::pages
  orders_overview_pages --- orders_overview_widgets["waiting for you<br/>spending summary"]:::widgets
  orders --- orders_protection["<b>protection</b>"]
  orders_protection --- orders_protection_pages["buyer protection"]:::pages
  orders_protection_pages --- orders_protection_widgets["protection badge"]:::widgets
  orders --- orders_history["<b>history</b>"]
  orders_history --- orders_history_pages["orders<br/>order<br/>buy again"]:::pages
  orders_history_pages --- orders_history_widgets["latest order<br/>order status"]:::widgets
  orders --- orders_delivery["<b>delivery</b>"]
  orders_delivery --- orders_delivery_pages["track delivery<br/>delivery preferences"]:::pages
  orders_delivery_pages --- orders_delivery_widgets["delivery estimate<br/>tracking map"]:::widgets
  orders --- orders_pickup["<b>pickup</b>"]
  orders_pickup --- orders_pickup_pages["arrange a pickup"]:::pages
  orders_pickup_pages --- orders_pickup_widgets["pickup points"]:::widgets
  orders --- orders_returns["<b>returns</b>"]
  orders_returns --- orders_returns_pages["start a return<br/>return<br/>return label"]:::pages
  orders_returns_pages --- orders_returns_widgets["return eligibility"]:::widgets
  orders --- orders_refunds["<b>refunds</b>"]
  orders_refunds --- orders_refunds_pages["refunds<br/>refund"]:::pages
  orders_refunds_pages --- orders_refunds_widgets["refund status"]:::widgets
  orders --- orders_claims["<b>claims</b>"]
  orders_claims --- orders_claims_pages["claims<br/>open a claim<br/>claim"]:::pages
  orders_claims_pages --- orders_claims_widgets["claim status"]:::widgets
  orders --- orders_cancellations["<b>cancellations</b>"]
  orders_cancellations --- orders_cancellations_pages["cancel an order"]:::pages
  orders_cancellations_pages --- orders_cancellations_widgets["cancel button"]:::widgets
  orders --- orders_invoices["<b>invoices</b>"]
  orders_invoices --- orders_invoices_pages["invoices<br/>invoice"]:::pages
  orders --- orders_handover["<b>handover</b>"]
  orders_handover --- orders_handover_pages["handover checklist<br/>transfer of ownership"]:::pages
  orders_handover_pages --- orders_handover_widgets["handover status"]:::widgets
  orders --- orders_warranties["<b>warranties</b>"]
  orders_warranties --- orders_warranties_pages["warranties<br/>warranty claim"]:::pages
  orders_warranties_pages --- orders_warranties_widgets["warranty status"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Selling

Run a business on the marketplace.

```mermaid
flowchart LR
  selling(["<b>selling</b>"])
  selling --- selling_overview["<b>overview</b>"]
  selling_overview --- selling_overview_pages["seller home"]:::pages
  selling_overview_pages --- selling_overview_widgets["sales today<br/>to-do list<br/>seller news"]:::widgets
  selling --- selling_onboarding["<b>onboarding</b>"]
  selling_onboarding --- selling_onboarding_pages["start selling<br/>business details"]:::pages
  selling_onboarding_pages --- selling_onboarding_widgets["setup checklist"]:::widgets
  selling --- selling_editor["<b>editor</b>"]
  selling_editor --- selling_editor_pages["create a listing<br/>edit a listing<br/>drafts<br/>import listings"]:::pages
  selling_editor_pages --- selling_editor_widgets["listing quality<br/>photo tips"]:::widgets
  selling --- selling_inventory["<b>inventory</b>"]
  selling_inventory --- selling_inventory_pages["my listings<br/>bulk edit<br/>archived listings"]:::pages
  selling_inventory_pages --- selling_inventory_widgets["stock alerts<br/>expiring listings"]:::widgets
  selling --- selling_sales["<b>sales</b>"]
  selling_sales --- selling_sales_pages["sales<br/>sale"]:::pages
  selling_sales_pages --- selling_sales_widgets["open sales<br/>sales chart"]:::widgets
  selling --- selling_repricing["<b>repricing</b>"]
  selling_repricing --- selling_repricing_pages["pricing rules<br/>price suggestions"]:::pages
  selling_repricing_pages --- selling_repricing_widgets["price suggestion"]:::widgets
  selling --- selling_promotions["<b>promotions</b>"]
  selling_promotions --- selling_promotions_pages["promotions<br/>create a promotion"]:::pages
  selling_promotions_pages --- selling_promotions_widgets["promotion status"]:::widgets
  selling --- selling_shopfront["<b>shopfront</b>"]
  selling_shopfront --- selling_shopfront_pages["edit shopfront<br/>shopfront preview"]:::pages
  selling_shopfront_pages --- selling_shopfront_widgets["shopfront status"]:::widgets
  selling --- selling_reputation["<b>reputation</b>"]
  selling_reputation --- selling_reputation_pages["reputation<br/>reviews received"]:::pages
  selling_reputation_pages --- selling_reputation_widgets["reputation score"]:::widgets
  selling --- selling_shipping["<b>shipping</b>"]
  selling_shipping --- selling_shipping_pages["shipping profiles<br/>shipping labels"]:::pages
  selling_shipping_pages --- selling_shipping_widgets["labels to print"]:::widgets
  selling --- selling_returns-received["<b>returns-received</b>"]
  selling_returns-received --- selling_returns-received_pages["returns to handle<br/>return decision"]:::pages
  selling_returns-received_pages --- selling_returns-received_widgets["open returns"]:::widgets
  selling --- selling_offers-received["<b>offers-received</b>"]
  selling_offers-received --- selling_offers-received_pages["offers received<br/>answer an offer"]:::pages
  selling_offers-received_pages --- selling_offers-received_widgets["new offers"]:::widgets
  selling --- selling_team["<b>team</b>"]
  selling_team --- selling_team_pages["team<br/>team roles"]:::pages
  selling --- selling_plans["<b>plans</b>"]
  selling_plans --- selling_plans_pages["seller plans<br/>change plan"]:::pages
  selling_plans_pages --- selling_plans_widgets["plan usage"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Insights

Understand how visible you are and what sells. For one seller, about their own listings. `visibility` answers "how often am I seen, and where do I rank?". `search-terms` answers "what did people type?".

```mermaid
flowchart LR
  insights(["<b>insights</b>"])
  insights --- insights_summary["<b>summary</b>"]
  insights_summary --- insights_summary_pages["insights home"]:::pages
  insights_summary_pages --- insights_summary_widgets["performance score<br/>what changed"]:::widgets
  insights --- insights_visibility["<b>visibility</b>"]
  insights_visibility --- insights_visibility_pages["visibility<br/>listing visibility"]:::pages
  insights_visibility_pages --- insights_visibility_widgets["impressions chart<br/>search position<br/>visibility tips"]:::widgets
  insights --- insights_search-terms["<b>search-terms</b>"]
  insights_search-terms --- insights_search-terms_pages["search terms<br/>search term"]:::pages
  insights_search-terms_pages --- insights_search-terms_widgets["top search terms<br/>missed searches"]:::widgets
  insights --- insights_traffic["<b>traffic</b>"]
  insights_traffic --- insights_traffic_pages["traffic<br/>traffic sources"]:::pages
  insights_traffic_pages --- insights_traffic_widgets["views chart"]:::widgets
  insights --- insights_engagement["<b>engagement</b>"]
  insights_engagement --- insights_engagement_pages["engagement"]:::pages
  insights_engagement_pages --- insights_engagement_widgets["favourites trend"]:::widgets
  insights --- insights_conversion["<b>conversion</b>"]
  insights_conversion --- insights_conversion_pages["sales funnel<br/>drop-off"]:::pages
  insights_conversion_pages --- insights_conversion_widgets["conversion chart"]:::widgets
  insights --- insights_revenue["<b>revenue</b>"]
  insights_revenue --- insights_revenue_pages["revenue<br/>revenue by listing"]:::pages
  insights_revenue_pages --- insights_revenue_widgets["revenue chart<br/>best sellers"]:::widgets
  insights --- insights_customers["<b>customers</b>"]
  insights_customers --- insights_customers_pages["customers<br/>repeat buyers"]:::pages
  insights_customers_pages --- insights_customers_widgets["buyer map"]:::widgets
  insights --- insights_benchmarks["<b>benchmarks</b>"]
  insights_benchmarks --- insights_benchmarks_pages["compare with similar sellers<br/>price position"]:::pages
  insights_benchmarks_pages --- insights_benchmarks_widgets["benchmark card"]:::widgets
  insights --- insights_ad-impact["<b>ad-impact</b>"]
  insights_ad-impact --- insights_ad-impact_pages["ad impact"]:::pages
  insights_ad-impact_pages --- insights_ad-impact_widgets["ad contribution"]:::widgets
  insights --- insights_forecasts["<b>forecasts</b>"]
  insights_forecasts --- insights_forecasts_pages["demand forecast"]:::pages
  insights_forecasts_pages --- insights_forecasts_widgets["demand chart"]:::widgets
  insights --- insights_alerts["<b>alerts</b>"]
  insights_alerts --- insights_alerts_pages["insight alerts<br/>create an alert"]:::pages
  insights_alerts_pages --- insights_alerts_widgets["latest insight alerts"]:::widgets
  insights --- insights_exports["<b>exports</b>"]
  insights_exports --- insights_exports_pages["exports<br/>scheduled exports"]:::pages
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Account

Who you are and what you prefer. `access` is the sign-in page. The signed-in user is held by `core/session`, so that every area can read it.

```mermaid
flowchart LR
  account(["<b>account</b>"])
  account --- account_access["<b>access</b>"]
  account_access --- account_access_pages["sign in<br/>register<br/>reset password<br/>sign in with a code<br/>confirm it's you<br/>choose a company"]:::pages
  account_access_pages --- account_access_widgets["account menu<br/>sign in prompt"]:::widgets
  account --- account_profile["<b>profile</b>"]
  account_profile --- account_profile_pages["profile<br/>public profile"]:::pages
  account_profile_pages --- account_profile_widgets["profile completeness"]:::widgets
  account --- account_addresses["<b>addresses</b>"]
  account_addresses --- account_addresses_pages["addresses"]:::pages
  account_addresses_pages --- account_addresses_widgets["address picker<br/>address form"]:::widgets
  account --- account_security["<b>security</b>"]
  account_security --- account_security_pages["password<br/>two-step sign-in<br/>sessions<br/>passkeys<br/>connected apps"]:::pages
  account_security_pages --- account_security_widgets["security check"]:::widgets
  account --- account_privacy["<b>privacy</b>"]
  account_privacy --- account_privacy_pages["data and consent<br/>download my data<br/>delete account"]:::pages
  account_privacy_pages --- account_privacy_widgets["consent banner"]:::widgets
  account --- account_preferences["<b>preferences</b>"]
  account_preferences --- account_preferences_pages["notification settings<br/>language and currency<br/>accessibility"]:::pages
  account_preferences_pages --- account_preferences_widgets["language picker<br/>currency picker"]:::widgets
  account --- account_loyalty["<b>loyalty</b>"]
  account_loyalty --- account_loyalty_pages["membership<br/>rewards<br/>points history"]:::pages
  account_loyalty_pages --- account_loyalty_widgets["points balance<br/>reward offer"]:::widgets
  account --- account_verification["<b>verification</b>"]
  account_verification --- account_verification_pages["identity check<br/>business check"]:::pages
  account_verification_pages --- account_verification_widgets["verified badge"]:::widgets
  account --- account_activity["<b>activity</b>"]
  account_activity --- account_activity_pages["my activity"]:::pages
  account_activity_pages --- account_activity_widgets["recent activity"]:::widgets
  account --- account_organizations["<b>organizations</b>"]
  account_organizations --- account_organizations_pages["company account<br/>company members<br/>approvals"]:::pages
  account_organizations_pages --- account_organizations_widgets["company switcher"]:::widgets
  account --- account_referrals["<b>referrals</b>"]
  account_referrals --- account_referrals_pages["invite friends"]:::pages
  account_referrals_pages --- account_referrals_widgets["referral banner"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Communication

Talk to people and get help. `inbox` is the page that lists past notifications. Delivering them is the job of `core/notifications`.

```mermaid
flowchart LR
  communication(["<b>communication</b>"])
  communication --- communication_messages["<b>messages</b>"]
  communication_messages --- communication_messages_pages["conversations<br/>conversation<br/>blocked people"]:::pages
  communication_messages_pages --- communication_messages_widgets["contact seller<br/>unread messages<br/>quick replies"]:::widgets
  communication --- communication_inbox["<b>inbox</b>"]
  communication_inbox --- communication_inbox_pages["notifications"]:::pages
  communication_inbox_pages --- communication_inbox_widgets["notification bell<br/>latest notifications"]:::widgets
  communication --- communication_announcements["<b>announcements</b>"]
  communication_announcements --- communication_announcements_pages["announcements"]:::pages
  communication_announcements_pages --- communication_announcements_widgets["announcement bar"]:::widgets
  communication --- communication_help["<b>help</b>"]
  communication_help --- communication_help_pages["help home<br/>help topic<br/>help article"]:::pages
  communication_help_pages --- communication_help_widgets["help search<br/>suggested articles"]:::widgets
  communication --- communication_cases["<b>cases</b>"]
  communication_cases --- communication_cases_pages["contact us<br/>my cases<br/>case"]:::pages
  communication_cases_pages --- communication_cases_widgets["case status"]:::widgets
  communication --- communication_assistant["<b>assistant</b>"]
  communication_assistant --- communication_assistant_pages["assistant"]:::pages
  communication_assistant_pages --- communication_assistant_widgets["chat button"]:::widgets
  communication --- communication_abuse-reports["<b>abuse-reports</b>"]
  communication_abuse-reports --- communication_abuse-reports_pages["report a listing<br/>report a person"]:::pages
  communication_abuse-reports_pages --- communication_abuse-reports_widgets["report button"]:::widgets
  communication --- communication_feedback["<b>feedback</b>"]
  communication_feedback --- communication_feedback_pages["give feedback"]:::pages
  communication_feedback_pages --- communication_feedback_widgets["feedback prompt"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Blocks

Fill any page with ready-made sections. 9 domains and 38 widgets, listed in [Components](components.md#blocks).

## Product

Show, check and choose what a kind of product needs.

```mermaid
flowchart LR
  product(["<b>product</b>"])
  product --- product_facts["<b>facts</b>"]
  product_facts --- product_facts_widgets["fact table<br/>share of a day<br/>amount breakdown<br/>headline number"]:::widgets
  product --- product_labels["<b>labels</b>"]
  product_labels --- product_labels_widgets["feature tags<br/>ingredient list<br/>suited for"]:::widgets
  product --- product_records["<b>records</b>"]
  product_records --- product_records_pages["full record"]:::pages
  product_records_pages --- product_records_widgets["dated log<br/>entry table<br/>family tree<br/>programme"]:::widgets
  product --- product_scales["<b>scales</b>"]
  product_scales --- product_scales_widgets["class label<br/>wear meter<br/>level<br/>suitable range"]:::widgets
  product --- product_checklists["<b>checklists</b>"]
  product_checklists --- product_checklists_pages["my checklist"]:::pages
  product_checklists_pages --- product_checklists_widgets["what is included<br/>requirements<br/>completeness"]:::widgets
  product --- product_compatibility["<b>compatibility</b>"]
  product_compatibility --- product_compatibility_pages["my things<br/>add a thing"]:::pages
  product_compatibility_pages --- product_compatibility_widgets["fits mine<br/>space check<br/>combination check<br/>code lookup<br/>coverage check"]:::widgets
  product --- product_sizes["<b>sizes</b>"]
  product_sizes --- product_sizes_pages["my sizes<br/>find my size"]:::pages
  product_sizes_pages --- product_sizes_widgets["size table<br/>size converter<br/>size finder<br/>how it fits"]:::widgets
  product --- product_calculators["<b>calculators</b>"]
  product_calculators --- product_calculators_pages["cost calculator"]:::pages
  product_calculators_pages --- product_calculators_widgets["running costs<br/>quantity needed<br/>bulk price<br/>return on investment"]:::widgets
  product --- product_configurator["<b>configurator</b>"]
  product_configurator --- product_configurator_pages["build your own<br/>my builds<br/>shared build"]:::pages
  product_configurator_pages --- product_configurator_widgets["option picker<br/>finish picker<br/>part builder<br/>set builder<br/>personalisation"]:::widgets
  product --- product_bookings["<b>bookings</b>"]
  product_bookings --- product_bookings_pages["book<br/>my bookings<br/>booking"]:::pages
  product_bookings_pages --- product_bookings_widgets["time slots<br/>stay calendar<br/>timetable<br/>group size"]:::widgets
  product --- product_drawings["<b>drawings</b>"]
  product_drawings --- product_drawings_pages["drawing viewer"]:::pages
  product_drawings_pages --- product_drawings_widgets["marked drawing<br/>dimensions<br/>floor plan"]:::widgets
  product --- product_seating["<b>seating</b>"]
  product_seating --- product_seating_pages["choose your places"]:::pages
  product_seating_pages --- product_seating_widgets["seat map<br/>view from the seat<br/>price zones"]:::widgets
  product --- product_guidance["<b>guidance</b>"]
  product_guidance --- product_guidance_pages["step-by-step guide"]:::pages
  product_guidance_pages --- product_guidance_widgets["step guide<br/>care advice<br/>rules and conditions<br/>warning"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Studio

Configure the markets. A client uses this to make a new market, change its layouts and theme, and define what it sells. It is lazy-loaded, so buyers never download it.

```mermaid
flowchart LR
  studio(["<b>studio</b>"])
  studio --- studio_markets["<b>markets</b>"]
  studio_markets --- studio_markets_pages["markets<br/>market settings<br/>create a market"]:::pages
  studio_markets_pages --- studio_markets_widgets["market switcher"]:::widgets
  studio --- studio_themes["<b>themes</b>"]
  studio_themes --- studio_themes_pages["theme editor<br/>theme gallery"]:::pages
  studio_themes_pages --- studio_themes_widgets["theme preview"]:::widgets
  studio --- studio_layouts["<b>layouts</b>"]
  studio_layouts --- studio_layouts_pages["pages<br/>layout editor<br/>layout history<br/>choose a frame<br/>choose a page template"]:::pages
  studio_layouts_pages --- studio_layouts_widgets["layout preview<br/>screen size preview"]:::widgets
  studio --- studio_widget-library["<b>widget-library</b>"]
  studio_widget-library --- studio_widget-library_pages["widgets<br/>widget options"]:::pages
  studio_widget-library_pages --- studio_widget-library_widgets["widget picker"]:::widgets
  studio --- studio_catalog["<b>catalog</b>"]
  studio_catalog --- studio_catalog_pages["listing types<br/>attributes<br/>categories"]:::pages
  studio_catalog_pages --- studio_catalog_widgets["attribute preview"]:::widgets
  studio --- studio_navigation["<b>navigation</b>"]
  studio_navigation --- studio_navigation_pages["menus<br/>menu editor"]:::pages
  studio --- studio_texts["<b>texts</b>"]
  studio_texts --- studio_texts_pages["texts<br/>translations"]:::pages
  studio_texts_pages --- studio_texts_widgets["missing translations"]:::widgets
  studio --- studio_notification-rules["<b>notification-rules</b>"]
  studio_notification-rules --- studio_notification-rules_pages["notification rules"]:::pages
  studio --- studio_publishing["<b>publishing</b>"]
  studio_publishing --- studio_publishing_pages["changes<br/>publish"]:::pages
  studio_publishing_pages --- studio_publishing_widgets["unpublished changes"]:::widgets
  studio --- studio_modules["<b>modules</b>"]
  studio_modules --- studio_modules_pages["modules<br/>module settings"]:::pages
  studio_modules_pages --- studio_modules_widgets["module status"]:::widgets
  studio --- studio_presets["<b>presets</b>"]
  studio_presets --- studio_presets_pages["presets<br/>preset editor"]:::pages
  studio_presets_pages --- studio_presets_widgets["preset preview"]:::widgets
  studio --- studio_interactions["<b>interactions</b>"]
  studio_interactions --- studio_interactions_pages["interaction settings"]:::pages
  studio_interactions_pages --- studio_interactions_widgets["interaction preview"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Analytics

Understand how the whole market is doing. For whoever runs a market, about all of it. `widget-performance` shows which widgets and layouts work, which feeds back into the studio.

```mermaid
flowchart LR
  analytics(["<b>analytics</b>"])
  analytics --- analytics_health["<b>health</b>"]
  analytics_health --- analytics_health_pages["market health"]:::pages
  analytics_health_pages --- analytics_health_widgets["metric tile<br/>live activity"]:::widgets
  analytics --- analytics_sales["<b>sales</b>"]
  analytics_sales --- analytics_sales_pages["market sales<br/>sales by category"]:::pages
  analytics_sales_pages --- analytics_sales_widgets["market sales chart"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.

## Operations

Keep the markets safe and running.

```mermaid
flowchart LR
  operations(["<b>operations</b>"])
  operations --- operations_moderation["<b>moderation</b>"]
  operations_moderation --- operations_moderation_pages["review queue<br/>listing review"]:::pages
  operations_moderation_pages --- operations_moderation_widgets["queue size"]:::widgets
  operations --- operations_reported["<b>reported</b>"]
  operations_reported --- operations_reported_pages["reports<br/>report"]:::pages
  operations --- operations_disputes["<b>disputes</b>"]
  operations_disputes --- operations_disputes_pages["disputes<br/>dispute"]:::pages
  operations_disputes_pages --- operations_disputes_widgets["open disputes"]:::widgets
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
```

Solid boxes are pages, dashed ones are widgets.
