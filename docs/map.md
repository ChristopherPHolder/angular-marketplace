# The map

**Status: proposed.** Today only a few placeholder libraries exist. This is the target to agree on before building.

One app that can become any marketplace. The backend sends a configuration that says what is sold, how it looks and which widgets go where. Boats and horses are two such configurations, called **markets**. There is no boat or horse code.

## The main pieces

```mermaid
flowchart TB
  app["<b>App</b><br/>starts up, loads the market, knows every area"]
  subgraph buyer["Areas for buyers"]
    direction LR
    discovery["<b>discovery</b><br/>find something"] -.-> listing["<b>listing</b><br/>decide on it"]
    listing -.-> purchase["<b>purchase</b><br/>commit and pay"] -.-> orders["<b>orders</b><br/>after paying"]
  end
  subgraph others["Areas for sellers, everyone and staff"]
    direction LR
    selling["<b>selling</b><br/>run a business"] ~~~ account["<b>account</b><br/>who you are"]
    account ~~~ communication["<b>communication</b><br/>talk and get help"] ~~~ studio["<b>studio</b><br/>configure the markets"]
  end
  core["<b>Core</b><br/>configuration, layout, widgets, catalog, notifications and more"]
  ds["<b>Design system</b> and <b>shared</b><br/>buttons, dialogs, money, dates"]
  buyer ~~~ others
  app --> buyer & others --> core --> ds
```

Solid arrows are imports and only point down. Dotted arrows show a buyer's path, not imports: **areas never import each other**. They meet through widgets, actions, notifications and links, all of which belong to [the core](core.md).

## How big it gets

| Piece                             | Domains |  Pages | Widgets | Libraries |
| --------------------------------- | ------: | -----: | ------: | --------: |
| [`discovery`](#discovery)         |       8 |     10 |      18 |        51 |
| [`listing`](#listing)             |       6 |      5 |      14 |        35 |
| [`purchase`](#purchase)           |       8 |     10 |      15 |        48 |
| [`orders`](#orders)               |       5 |      8 |       3 |        26 |
| [`selling`](#selling)             |      11 |     19 |      10 |        62 |
| [`account`](#account)             |       8 |     13 |       6 |        43 |
| [`communication`](#communication) |       4 |      7 |       5 |        24 |
| [`studio`](#studio)               |       9 |     17 |       1 |        45 |
| [Core](core.md)                   |      17 |        |         |        44 |
| Design system                     |         |        |         |        42 |
| Shared                            |         |        |         |         7 |
| **Total**                         |  **76** | **89** |  **72** |   **427** |

Every page and every widget is a library. Each domain in an area adds one for its interface pieces, one for its data and, if it has pages, one for its routes. [Decision 13](decisions/0013-size.md) explains the target.

## Inside an area

Folders follow `libs/<area>/<domain>/<library>`:

```mermaid
flowchart TB
  subgraph d["libs/listing/reviews"]
    direction TB
    shell["<b>feature-shell</b><br/>routes"] --> page["<b>feature-all-reviews</b><br/>page"]
    summary["<b>widget-rating-summary</b>"]
    list["<b>widget-review-list</b>"]
    page --> ui & data
    summary --> ui & data
    list --> ui & data
    ui["<b>ui</b><br/>stars, review card"]
    data["<b>data-access</b><br/>store and API calls"]
  end
  router(["Router"]) -. opens .-> shell
  host(["Widget host"]) -. loads by name .-> summary & list
```

A **page** is opened by a route. A **widget** is a self-contained piece that a layout can place on any page. Both are lazy-loaded.

## Discovery

Find something worth looking at.

```mermaid
flowchart LR
  discovery(["<b>discovery</b>"])
  discovery --- discovery_landing["<b>landing</b>"]
  discovery_landing --- discovery_landing_p["landing"]:::page
  discovery_landing_p --- discovery_landing_w["hero<br/>banner<br/>trust strip"]:::widget
  discovery --- discovery_search["<b>search</b>"]
  discovery_search --- discovery_search_p["results"]:::page
  discovery_search_p --- discovery_search_w["search bar<br/>suggestions<br/>filters<br/>result list<br/>result map"]:::widget
  discovery --- discovery_categories["<b>categories</b>"]
  discovery_categories --- discovery_categories_p["category index<br/>category"]:::page
  discovery_categories_p --- discovery_categories_w["category menu<br/>category grid"]:::widget
  discovery --- discovery_collections["<b>collections</b>"]
  discovery_collections --- discovery_collections_p["collection"]:::page
  discovery_collections_p --- discovery_collections_w["collection carousel"]:::widget
  discovery --- discovery_recommendations["<b>recommendations</b>"]
  discovery_recommendations --- discovery_recommendations_w["similar listings<br/>recently viewed<br/>picked for you"]:::widget
  discovery --- discovery_guides["<b>guides</b>"]
  discovery_guides --- discovery_guides_p["guide index<br/>guide"]:::page
  discovery_guides_p --- discovery_guides_w["guide teaser"]:::widget
  discovery --- discovery_saved["<b>saved</b>"]
  discovery_saved --- discovery_saved_p["favourites<br/>saved searches"]:::page
  discovery_saved_p --- discovery_saved_w["favourites strip<br/>save this search"]:::widget
  discovery --- discovery_compare["<b>compare</b>"]
  discovery_compare --- discovery_compare_p["compare"]:::page
  discovery_compare_p --- discovery_compare_w["compare tray"]:::widget
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

The landing page is `/`. There is no separate "home": it is the first step of discovery, and its layout comes from the market.

## Listing

Decide whether this is the one.

```mermaid
flowchart LR
  listing(["<b>listing</b>"])
  listing --- listing_details["<b>details</b>"]
  listing_details --- listing_details_p["listing details"]:::page
  listing_details_p --- listing_details_w["gallery<br/>key facts<br/>description<br/>specifications<br/>documents<br/>pedigree"]:::widget
  listing --- listing_questions["<b>questions</b>"]
  listing_questions --- listing_questions_w["questions and answers"]:::widget
  listing --- listing_reviews["<b>reviews</b>"]
  listing_reviews --- listing_reviews_p["all reviews"]:::page
  listing_reviews_p --- listing_reviews_w["rating summary<br/>review list"]:::widget
  listing --- listing_sellers["<b>sellers</b>"]
  listing_sellers --- listing_sellers_p["seller profile<br/>seller directory"]:::page
  listing_sellers_p --- listing_sellers_w["seller card<br/>more from this seller"]:::widget
  listing --- listing_pricing["<b>pricing</b>"]
  listing_pricing --- listing_pricing_w["price rating<br/>price history"]:::widget
  listing --- listing_viewings["<b>viewings</b>"]
  listing_viewings --- listing_viewings_p["book a viewing"]:::page
  listing_viewings_p --- listing_viewings_w["viewing slots"]:::widget
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

`pedigree` shows how a market gets something special. It is an ordinary widget that the horse market's layout uses and the boat market's doesn't.

## Purchase

Commit and pay.

```mermaid
flowchart LR
  purchase(["<b>purchase</b>"])
  purchase --- purchase_bag["<b>bag</b>"]
  purchase_bag --- purchase_bag_p["bag"]:::page
  purchase_bag_p --- purchase_bag_w["buy box<br/>bag summary<br/>bag button"]:::widget
  purchase --- purchase_offers["<b>offers</b>"]
  purchase_offers --- purchase_offers_p["make an offer<br/>offer"]:::page
  purchase_offers_p --- purchase_offers_w["offer button"]:::widget
  purchase --- purchase_auctions["<b>auctions</b>"]
  purchase_auctions --- purchase_auctions_p["auction"]:::page
  purchase_auctions_p --- purchase_auctions_w["bid box<br/>countdown"]:::widget
  purchase --- purchase_checkout["<b>checkout</b>"]
  purchase_checkout --- purchase_checkout_p["checkout<br/>confirmation"]:::page
  purchase_checkout_p --- purchase_checkout_w["order summary<br/>address step<br/>delivery step<br/>payment step"]:::widget
  purchase --- purchase_payments["<b>payments</b>"]
  purchase_payments --- purchase_payments_p["payment methods"]:::page
  purchase_payments_p --- purchase_payments_w["payment form<br/>deposit"]:::widget
  purchase --- purchase_vouchers["<b>vouchers</b>"]
  purchase_vouchers --- purchase_vouchers_w["voucher field"]:::widget
  purchase --- purchase_finance["<b>finance</b>"]
  purchase_finance --- purchase_finance_p["calculator<br/>application"]:::page
  purchase_finance_p --- purchase_finance_w["monthly cost"]:::widget
  purchase --- purchase_insurance["<b>insurance</b>"]
  purchase_insurance --- purchase_insurance_p["insurance quote"]:::page
  purchase_insurance_p --- purchase_insurance_w["insurance offer"]:::widget
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

A market chooses how things are sold: at a fixed price, by offer, at auction or with a deposit. Its layout then places the matching widget.

## Orders

Everything after paying.

```mermaid
flowchart LR
  orders(["<b>orders</b>"])
  orders --- orders_history["<b>history</b>"]
  orders_history --- orders_history_p["orders<br/>order"]:::page
  orders_history_p --- orders_history_w["latest order"]:::widget
  orders --- orders_delivery["<b>delivery</b>"]
  orders_delivery --- orders_delivery_p["track delivery"]:::page
  orders_delivery_p --- orders_delivery_w["delivery estimate<br/>tracking map"]:::widget
  orders --- orders_returns["<b>returns</b>"]
  orders_returns --- orders_returns_p["start a return<br/>return"]:::page
  orders --- orders_claims["<b>claims</b>"]
  orders_claims --- orders_claims_p["open a claim<br/>claim"]:::page
  orders --- orders_invoices["<b>invoices</b>"]
  orders_invoices --- orders_invoices_p["invoices"]:::page
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

## Selling

Run a business on the marketplace.

```mermaid
flowchart LR
  selling(["<b>selling</b>"])
  selling --- selling_overview["<b>overview</b>"]
  selling_overview --- selling_overview_p["seller home"]:::page
  selling_overview_p --- selling_overview_w["sales today<br/>to-do list"]:::widget
  selling --- selling_editor["<b>editor</b>"]
  selling_editor --- selling_editor_p["create a listing<br/>edit a listing<br/>drafts"]:::page
  selling_editor_p --- selling_editor_w["listing quality"]:::widget
  selling --- selling_inventory["<b>inventory</b>"]
  selling_inventory --- selling_inventory_p["my listings<br/>bulk edit"]:::page
  selling_inventory_p --- selling_inventory_w["stock alerts"]:::widget
  selling --- selling_sales["<b>sales</b>"]
  selling_sales --- selling_sales_p["sales<br/>sale"]:::page
  selling_sales_p --- selling_sales_w["open sales"]:::widget
  selling --- selling_promotions["<b>promotions</b>"]
  selling_promotions --- selling_promotions_p["promotions<br/>create a promotion"]:::page
  selling_promotions_p --- selling_promotions_w["promotion status"]:::widget
  selling --- selling_ads["<b>ads</b>"]
  selling_ads --- selling_ads_p["ad campaigns<br/>ad report"]:::page
  selling_ads_p --- selling_ads_w["sponsored listings"]:::widget
  selling --- selling_shopfront["<b>shopfront</b>"]
  selling_shopfront --- selling_shopfront_p["edit shopfront"]:::page
  selling --- selling_insights["<b>insights</b>"]
  selling_insights --- selling_insights_p["traffic<br/>conversion"]:::page
  selling_insights_p --- selling_insights_w["views chart"]:::widget
  selling --- selling_payouts["<b>payouts</b>"]
  selling_payouts --- selling_payouts_p["payouts<br/>payout"]:::page
  selling_payouts_p --- selling_payouts_w["next payout"]:::widget
  selling --- selling_reputation["<b>reputation</b>"]
  selling_reputation --- selling_reputation_p["reputation"]:::page
  selling_reputation_p --- selling_reputation_w["reputation score"]:::widget
  selling --- selling_plans["<b>plans</b>"]
  selling_plans --- selling_plans_p["seller plans"]:::page
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

## Account

Who you are and what you prefer.

```mermaid
flowchart LR
  account(["<b>account</b>"])
  account --- account_access["<b>access</b>"]
  account_access --- account_access_p["sign in<br/>register<br/>reset password"]:::page
  account_access_p --- account_access_w["account menu"]:::widget
  account --- account_profile["<b>profile</b>"]
  account_profile --- account_profile_p["profile"]:::page
  account --- account_addresses["<b>addresses</b>"]
  account_addresses --- account_addresses_p["addresses"]:::page
  account_addresses_p --- account_addresses_w["address picker"]:::widget
  account --- account_security["<b>security</b>"]
  account_security --- account_security_p["password<br/>sessions"]:::page
  account --- account_privacy["<b>privacy</b>"]
  account_privacy --- account_privacy_p["data and consent"]:::page
  account_privacy_p --- account_privacy_w["consent banner"]:::widget
  account --- account_preferences["<b>preferences</b>"]
  account_preferences --- account_preferences_p["notification settings<br/>language and currency"]:::page
  account_preferences_p --- account_preferences_w["language picker"]:::widget
  account --- account_loyalty["<b>loyalty</b>"]
  account_loyalty --- account_loyalty_p["membership<br/>rewards"]:::page
  account_loyalty_p --- account_loyalty_w["points balance"]:::widget
  account --- account_verification["<b>verification</b>"]
  account_verification --- account_verification_p["identity check"]:::page
  account_verification_p --- account_verification_w["verified badge"]:::widget
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

`access` is the sign-in page. The signed-in user is held by `core/session`, so that every area can read it.

## Communication

Talk to people and get help.

```mermaid
flowchart LR
  communication(["<b>communication</b>"])
  communication --- communication_messages["<b>messages</b>"]
  communication_messages --- communication_messages_p["conversations<br/>conversation"]:::page
  communication_messages_p --- communication_messages_w["contact seller<br/>unread messages"]:::widget
  communication --- communication_inbox["<b>inbox</b>"]
  communication_inbox --- communication_inbox_p["notifications"]:::page
  communication_inbox_p --- communication_inbox_w["notification bell"]:::widget
  communication --- communication_help["<b>help</b>"]
  communication_help --- communication_help_p["help home<br/>help article<br/>contact us"]:::page
  communication_help_p --- communication_help_w["help search"]:::widget
  communication --- communication_reports["<b>reports</b>"]
  communication_reports --- communication_reports_p["report a listing"]:::page
  communication_reports_p --- communication_reports_w["report button"]:::widget
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

`inbox` is the page that lists past notifications. Delivering them is the job of `core/notifications`.

## Studio

Configure and run the markets.

```mermaid
flowchart LR
  studio(["<b>studio</b>"])
  studio --- studio_markets["<b>markets</b>"]
  studio_markets --- studio_markets_p["markets<br/>market settings"]:::page
  studio_markets_p --- studio_markets_w["market switcher"]:::widget
  studio --- studio_themes["<b>themes</b>"]
  studio_themes --- studio_themes_p["theme editor"]:::page
  studio --- studio_layouts["<b>layouts</b>"]
  studio_layouts --- studio_layouts_p["pages<br/>layout editor"]:::page
  studio --- studio_catalog["<b>catalog</b>"]
  studio_catalog --- studio_catalog_p["categories<br/>attributes"]:::page
  studio --- studio_content["<b>content</b>"]
  studio_content --- studio_content_p["guides<br/>banners"]:::page
  studio --- studio_broadcasts["<b>broadcasts</b>"]
  studio_broadcasts --- studio_broadcasts_p["notification templates<br/>broadcasts"]:::page
  studio --- studio_experiments["<b>experiments</b>"]
  studio_experiments --- studio_experiments_p["experiments<br/>feature flags"]:::page
  studio --- studio_moderation["<b>moderation</b>"]
  studio_moderation --- studio_moderation_p["review queue<br/>reported listings"]:::page
  studio --- studio_people["<b>people</b>"]
  studio_people --- studio_people_p["people<br/>roles"]:::page
  classDef page stroke-width:2px
  classDef widget stroke-dasharray:4 3
```

Staff use this to make a new market, change its layouts and theme, and define what it sells. It is lazy-loaded, so buyers never download it.

Solid boxes are pages. Dashed ones are widgets.

## From today's libraries to this

| Today                             | Becomes                                              |
| --------------------------------- | ---------------------------------------------------- |
| `boats/*`, `horses/*`             | Two market configurations, with no code of their own |
| `BoatCard`, `HorseCard`           | One listing card in `core/catalog`                   |
| `BoatsListings`, `HorsesListings` | `discovery/search`                                   |
| `payments/feature-checkout`       | `purchase/checkout`                                  |
| `payments/data-access` (the bag)  | `purchase/bag`                                       |
| `auth/feature-sign-in`            | `account/access`                                     |
| `auth/data-access`                | `core/session`                                       |
| `shared/ui`                       | The design system                                    |
