# Domain map

**Status: proposed.** Only `boats`, `horses`, `payments`, `auth` and `shared` exist today, as placeholders. The rest is the plan to agree on before building. [Decision 8](decisions/0008-marketplace-domains.md) explains the choices.

## The layers

```mermaid
flowchart TB
  app["<b>App</b><br/>marketplace: header, home page, top-level routes"]
  subgraph m["Marketplaces: what is sold"]
    direction LR
    boats ~~~ horses
  end
  subgraph c["Capabilities: what any marketplace needs"]
    direction LR
    search ~~~ selling ~~~ messages ~~~ payments ~~~ orders
    services ~~~ promotions ~~~ reviews ~~~ account
  end
  subgraph f["Foundation"]
    direction LR
    auth ~~~ shared
  end
  app --> m --> c --> f
```

A domain may import from any layer below its own, never from its own layer or above. The one exception is in the foundation, where `auth` may use `shared`.

## The domains

| Domain       | Holds                                                          | State       |
| ------------ | -------------------------------------------------------------- | ----------- |
| `boats`      | Boat listings, boat details, the "sell a boat" form, guides    | Placeholder |
| `horses`     | Horse listings, horse details, the "sell a horse" form, guides | Placeholder |
| `search`     | Search across marketplaces, filters, saved searches            | Planned     |
| `selling`    | Seller hub: a seller's listings, drafts and public profile     | Planned     |
| `messages`   | Conversations between buyer and seller                         | Planned     |
| `payments`   | Bag, checkout, payment methods                                 | Placeholder |
| `orders`     | Purchases, order status, delivery                              | Planned     |
| `services`   | Finance, insurance, inspections                                | Planned     |
| `promotions` | Promoted listings and seller plans                             | Planned     |
| `reviews`    | Ratings of sellers                                             | Planned     |
| `account`    | Profile, favourites, notification settings                     | Planned     |
| `auth`       | Sign-in, the current user, the route guard                     | Placeholder |
| `shared`     | Code with no business meaning                                  | Placeholder |

## The pages

| Page               | Route                             | Library                          | Seen at                                                               |
| ------------------ | --------------------------------- | -------------------------------- | --------------------------------------------------------------------- |
| Home               | `/`                               | the app                          |                                                                       |
| Listings           | `/boats`, `/horses`               | `<marketplace>/feature-listings` | Boat Trader "Find", ehorses "Horses"                                  |
| Listing details    | `/boats/:id`, `/horses/:id`       | `<marketplace>/feature-details`  |                                                                       |
| Sell               | `/boats/sell`, `/horses/sell`     | `<marketplace>/feature-sell`     | Boat Trader "Sell Your Boat", ehorses "Place advert"                  |
| Guides             | `/boats/guides`, `/horses/guides` | `<marketplace>/feature-guides`   | Boat Trader "Research", ehorses "Magazine"                            |
| Search             | `/search`                         | `search/feature-results`         |                                                                       |
| Seller hub         | `/selling`                        | `selling/feature-hub`            | Amazon "Selling Partner Services"                                     |
| Seller profile     | `/sellers/:id`                    | `selling/feature-profile`        |                                                                       |
| Messages           | `/messages`                       | `messages/feature-inbox`         | ehorses "My ehorses"                                                  |
| Bag and checkout   | `/checkout`                       | `payments/feature-checkout`      | Mercado Pago                                                          |
| Orders             | `/orders`                         | `orders/feature-orders`          | Mercado Envios, Amazon "Transportation, Shipping, Logistics"          |
| Finance, insurance | `/services`                       | `services/feature-overview`      | Boat Trader "Finance" and "Services", Mercado Libre's credit business |
| Promote a listing  | `/promotions`                     | `promotions/feature-promote`     | Mercado Ads, Amazon Ads, ehorses "Premium"                            |
| Account            | `/account`                        | `account/feature-profile`        | ehorses "My ehorses"                                                  |
| Sign in            | `/sign-in`                        | `auth/feature-sign-in`           |                                                                       |

An empty last column means the page is a common one that we didn't trace to a source. `reviews` has no page of its own: other pages show its components.

## How domains work together

Capabilities don't import each other, and don't know what a boat is. They meet in three ways:

- **A marketplace composes them.** The boat details page uses `ui` and `data-access` libraries from `reviews`, `messages`, `services` and `payments` to show a rating, contact the seller, estimate a loan and add to the bag.
- **A capability defines its own general type.** `payments` takes a `BagItem`, and each marketplace turns its listing into one. `search` would do the same with a result.
- **Routes.** Checkout navigates to `/orders/:id` when payment succeeds.

Selling uses the first way. Boats and horses need different fields, so each marketplace has its own sell form, built from the shared steps in `selling/ui`.
