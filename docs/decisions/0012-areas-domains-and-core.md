# 12. Areas, domains and a core

Status: accepted

## Context

Without boats and horses as the main split, we need another one. The biggest marketplaces divide by what people are doing: finding, buying, receiving, selling.

| Source                | What we took                                                                                                                                                                                                                       |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mercado Libre         | Its developer guides are grouped into items, presales, orders and shipments, refunds and claims, post-sale messages, promotions, invoices, metrics and ads. Hence `returns`, `claims`, `invoices`, `ads` and `insights` as domains |
| eBay                  | Its developer site is split into selling and buying. Selling has listings, account, orders, offers and leads, communication, marketing and analytics                                                                               |
| Amazon                | Separate teams for shopping, selling partners, ads, customer service and delivery                                                                                                                                                  |
| Boat Trader, ehorses  | Finance, insurance, guides, favourites and messages                                                                                                                                                                                |
| Uber                  | Layers that only depend downward, and domains that don't know each other                                                                                                                                                           |
| Trellis               | A real Angular and Nx workspace with a scope per domain, and shells, features, UI and data access inside it                                                                                                                        |
| Feature-Sliced Design | A layer of business entities below the features, and no imports between slices of the same layer                                                                                                                                   |

## Decision

- Nineteen **areas** by what people do. For buying: `discovery`, `search`, `listing`, `purchase` and `orders`. For selling: `selling`, `insights`, `earnings` and `advertising`. For everyone: `services`, `account`, `communication`, `community`, `blocks` and `product`. For running a market: `studio`, `analytics` and `operations`. For running the platform: `platform`.
- These groups only sort the areas. They aren't kinds of user, since one person can buy and sell.
- Each area holds several **domains**, and each domain is cut into the usual library types plus `widget` and `testing`.
- **Entities**, such as `listing` and `order`, sit below the areas. Buyers, sellers and staff all look at the same order, so no single area can own it.
- A **core** of separate mechanisms sits below them, then the design system and a toolkit of plain functions.
- Areas never import each other. Domains in the same area may use each other's `data-access`.
- Analytics comes twice: `insights` for one seller about their own listings, and `analytics` for staff about the whole market. Both use `core/reporting`.
- Everything stays in one app, in line with [decision 1](0001-one-app-default-nx-setup.md).

The full list is in [the map](../map.md), and [connections](../connections.md) shows how the areas work together.

## Consequences

- Lint rules need new tags for the area and the layer, and the `widget` and `testing` types.
- An area is about the right size for one team or a few.

## Sources

- [Mercado Libre: developer guides](https://global-selling.mercadolibre.com/devsite/api-docs)
- [eBay developers](https://developer.ebay.com/)
- [Amazon teams](https://atoz.amazon/en-us/jobs/teams)
- [Uber: domain-oriented microservice architecture](https://www.uber.com/blog/microservice-architecture/)
- [How Trellis structures its Nx monorepo](https://tech.trellis.org/blog/2025-08-04-Building-at-Scale-How-Trellis-Structures-Our-Nx-Monorepo/)
- [Feature-Sliced Design](https://feature-sliced.design/docs/get-started/overview)
