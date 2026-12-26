import { Effect, Layer } from 'effect';
import { AreaPlugin, onChanges } from '@marketplace/server/plugins';
import { makeKeepStock } from './keep-stock';
import { PricingRules, applyPricingRules } from './pricing-rules';
import { checkBusinessAgain, openShop } from './shops';
import { teamRoutes } from './team-routes';
import { tellPriceDropped } from './tell-price-dropped';
import { tradeRoutes } from './trade-routes';

/** What only a shop's own people can do for it, what follows from a sale, and what happens once the market lets a shop in. */
export const sellingServer: AreaPlugin = {
  area: 'selling',
  layer: Layer.mergeAll(
    teamRoutes,
    onChanges(openShop),
    onChanges(checkBusinessAgain),
    // Whoever comes next must not find what somebody just bought.
    Layer.unwrap(
      Effect.map(makeKeepStock, (keep) => onChanges(keep, { atOnce: true })),
    ),
    onChanges(tellPriceDropped),
    Layer.mergeAll(tradeRoutes, applyPricingRules).pipe(
      Layer.provide(PricingRules.layer),
    ),
  ),
};
