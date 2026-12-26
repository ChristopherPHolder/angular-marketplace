import { Layer } from 'effect';
import { AreaPlugin, onChanges } from '@marketplace/server/plugins';
import { keepStock } from './keep-stock';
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
    // Two orders at once must not count from the same number.
    onChanges(keepStock, { oneByOne: true }),
    onChanges(tellPriceDropped),
    Layer.mergeAll(tradeRoutes, applyPricingRules).pipe(
      Layer.provide(PricingRules.layer),
    ),
  ),
};
