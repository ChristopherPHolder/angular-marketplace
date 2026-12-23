# What enterprise commerce platforms offer

Notes for growing [the plan](../map.md), from public pages read through web searches on December 23, 2026. Most are vendor pages and describe what the vendor says it sells. We take ideas for areas and domains, not wording, screens or data models.

## What we take

| They offer                                                                                                      | Why we take it                                                                   | In the plan                                                        |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Company accounts with subsidiaries, own catalogs and prices, negotiable quotes, order lists, approval rules [1] | Companies buy differently from one person: several people, limits, agreed prices | `organization`, `procurement`, `contract-pricing`, `quoting`       |
| Business units, roles and approval rules inherited down a hierarchy [2] [3]                                     | Without them a buying company can't delegate anything                            | `organization/units`, `roles`, `approval-rules`                    |
| Contract prices, quote requests and punchout into the buyer's own purchasing system, built in [4]               | Large buyers order from their own system                                         | `procurement/punchout`, `sourcing`, `contract-pricing`             |
| Operators onboard sellers with identity checks, take a commission and pay out in billing cycles [5]             | This is how a marketplace earns                                                  | `seller-relations`, `commissions`                                  |
| Seller records with offer counts, ratings, response times and suspensions [6]                                   | Operators have to watch the quality of many sellers                              | `seller-success`, `catalog-ops`, `seller-relations/interventions`  |
| A health page that shows a seller their standing and violations [7]                                             | Sellers need to see trouble before they are suspended                            | `seller-success/account-health`, `service-levels`                  |
| Sourcing rules, stock across locations, store fulfilment, returns and exceptions [8]                            | Once stock is in several places, somebody decides where an order ships from      | `fulfilment`, `returns-center`, `shipping-desk`, `planning`        |
| Workflows of one trigger, conditions and actions, with connectors to other apps [9]                             | Every company automates its own routine                                          | `rules-engine`, `integrations` (next to the existing `automation`) |
| Report builders, dashboards and reports sent on a schedule [10]                                                 | Fixed reports never answer the next question                                     | `reporting`                                                        |
| Single sign-on, row-level permissions and an audit log [11]                                                     | Companies don't buy without them                                                 | `identity`                                                         |
| Segments, targeted content, recommendations and merchandising rules on top of search [12]                       | Shoppers see different things, and staff need to steer it                        | `personalization`, `merchandising`                                 |
| Plans, usage, proration and retries of failed payments [13]                                                     | Selling again every month needs its own back office                              | `recurring`                                                        |
| Trader checks, notices, statements of reasons and internal appeals, which EU law asks of marketplaces [14] [15] | A marketplace in the EU has to have them                                         | `trust-safety`                                                     |

## From what we already planned

`shipping-desk`, `insurance`, `rentals`, `wholesale` and `helpdesk` are the areas [Growth](../growth.md) named for when the plan falls short. `cross-border`, `projects`, `facilities`, `quality`, `sustainability`, `treasury` and `field-service` are ordinary work of a company that sells and ships goods. We didn't research these.

## What we don't take

- Anything only one vendor's product needs, such as its certification or its app store rules.
- Feature lists we couldn't find more about than a slogan, such as "AI assistants" for sellers.

## Sources

1. [Adobe Commerce: introduction to B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction)
2. [commercetools: business units and associates](https://docs.commercetools.com/api/associates-overview)
3. [commercetools: approval rules](https://docs.commercetools.com/api/projects/approval-rules)
4. [TechTarget: how to choose a B2B e-commerce platform](https://www.techtarget.com/searchCustomerExperience/tip/How-to-choose-a-B2B-e-commerce-platform)
5. [Stripe: connector for Mirakl marketplaces](https://docs.stripe.com/connectors/mirakl)
6. [Mirakl: seller API, stores](https://developer.mirakl.com/content/product/mmp/rest/seller/openapi3/stores)
7. [Amazon: account health rating](https://sellercentral.amazon.com/gp/help/external/GR786P4BPEVKTBAG)
8. [Oracle: what is order management](https://www.oracle.com/scm/order-management/what-is-order-management/)
9. [Shopify Flow reference](https://help.shopify.com/en/manual/shopify-flow/reference)
10. [Adobe Commerce: business intelligence](https://business.adobe.com/products/commerce/business-intelligence)
11. [Vendure: platform](https://vendure.io/product/platform/plugins)
12. [Adobe Commerce: personalization](https://business.adobe.com/uk/products/magento/commerce-personalization)
13. [Stripe Billing: features](https://stripe.com/au/billing/features)
14. [CCPC: the Digital Services Act](https://www.ccpc.ie/enforcement-and-regulation/digital/the-digital-services-act)
15. [Taylor Wessing: DSA requirements for online marketplaces](https://www.taylorwessing.com/en/insights-and-events/insights/2023/09/requirements-for-online-marketplaces)
