# 8. The marketplace's domains

Status: replaced by [9](0009-markets-are-configuration.md) and [12](0012-areas-domains-and-core.md)

## Context

Before building, we need to know which domains a marketplace has and which may depend on which. We looked at how large marketplaces divide their business, and at what specialist boat and horse sites offer.

| Source        | What we saw                                                                                                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mercado Libre | Separate businesses around the marketplace: payments (Mercado Pago), credit, logistics (Mercado Envios), ads (Mercado Ads), loyalty and classifieds for vehicles and property |
| Amazon        | Teams for shopping, selling partners, ads, customer service, fulfillment and shipping                                                                                         |
| Boat Trader   | Menu sections: sell, find, finance, services and research                                                                                                                     |
| ehorses       | Menu sections: horses, classifieds, magazine, premium and "My ehorses" with ads, messages, favourites and account                                                             |
| Uber (DOMA)   | Domains arranged in layers that depend only downward, and don't know about each other                                                                                         |

These sources show how the companies describe their products and teams. Except for Uber's, they don't show how the code is organized.

## Decision

Take the domains from the marketplaces and the layering from Uber:

1. **Marketplaces** hold what is specific to a boat or a horse.
2. **Capabilities** hold what any marketplace needs, and never depend on a marketplace or on each other.
3. **Foundation** holds sign-in and shared code.

[The map](../map.md) has the current split.

Left out for now: customer service, loyalty, video and warehouse fulfillment. They would add size without showing a new pattern.

## Consequences

- A third marketplace is a new folder and one line in the app's routes.
- A page that combines several capabilities belongs to a marketplace or to the app.
- ESLint needs a rule per layer. Today it lets `payments` use `auth`, which this decision keeps.

## Open question

Mercado Libre treats vehicles as classifieds and charges only a placing fee, not a cut of the sale. A boat or a horse isn't an ordinary bag item either. We keep the bag and checkout because payments are part of what this demo should show, but checkout could take a **deposit** that reserves the listing instead of the full price.

## Sources

- [Mercado Libre annual report for 2025](https://www.sec.gov/Archives/edgar/data/1099590/000109959026000006/meli-20251231.htm)
- [Amazon teams](https://atoz.amazon/en-us/jobs/teams)
- [Boat Trader](https://www.boattrader.com/) and [ehorses](https://www.ehorses.com/)
- [Domain-oriented microservice architecture](https://www.uber.com/blog/microservice-architecture/), Uber
