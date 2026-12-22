# 11. One notification mechanism

Status: accepted

## Context

Bags, offers, messages and orders all have something to tell the user. If each area does it alone, users get several styles, duplicates and no single place to turn them off.

## Decision

- Everything goes through `core/notifications`, whether it starts in the browser or on the backend.
- The sender gives a topic and content. It doesn't choose toast, banner or bell; rules in the market's configuration do.
- Areas may subscribe to topics, for example to refresh an order.

[The core](../core.md#notifications-one-place-to-push-many-places-to-show) shows how it works.

## Consequences

- Notifications announce what already happened. To make something happen, use an action. Otherwise the notifier turns into a hidden way for areas to call each other.

## Sources

Our own design. We found no published source to base it on.
