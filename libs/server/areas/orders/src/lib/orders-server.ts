import { Clock, Effect, Layer } from 'effect';
import {
  AreaPlugin,
  lookAfterMarkets,
  onChanges,
} from '@marketplace/server/plugins';
import { takeOverLateClaims } from './late-claims';
import { tellAboutOrders } from './tell-about-orders';

const lateClaims = lookAfterMarkets({
  every: '1 hour',
  what: 'late claims',
  look: (market) =>
    Effect.flatMap(Clock.currentTimeMillis, (now) =>
      takeOverLateClaims(market, now),
    ),
});

/** What happens after an order without anybody asking for it. */
export const ordersServer: AreaPlugin = {
  area: 'orders',
  layer: Layer.mergeAll(onChanges(tellAboutOrders), lateClaims),
};
