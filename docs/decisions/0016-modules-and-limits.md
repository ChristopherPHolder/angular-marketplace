# 16. Features are modules, and not everything is configurable

Status: proposed

## Context

A client may not want auctions, a community or advertising. Checking the plan for this showed that some features couldn't be switched off: checkout needed vouchers and a bag, and seller onboarding needed paid plans.

## Decision

- Every domain is a module that a market can switch off, unless it is marked as always on.
- An always-on module may not need one that can be off. `npm run map` checks this.
- Settings come in layers: defaults, blueprint, client, market, experiment.
- Clients choose and tune sales processes, widgets and roles. They don't program them.
- A new `platform` area is for the people who run the white label: clients, packages, blueprints, usage and billing.

[White label](../white-label.md) shows how it works.

## Consequences

- We can't test every combination of modules. We test each blueprint, and each module switched off on its own.
- Requests that configuration can't meet take a release.

## Sources

- [Sharetribe: transaction processes](https://www.sharetribe.com/docs/concepts/transactions/transaction-process/)
