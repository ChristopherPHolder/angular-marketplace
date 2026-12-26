import { Layer } from 'effect';
import { AreaPlugin } from '@marketplace/server/plugins';
import { auctions } from './auctions';
import { checkoutRoutes } from './checkout-routes';
import { contractRoutes } from './contracts/contract-routes';

/** What people buy, and what they sign. What each of them may do is checked here, not in a browser. */
export const purchaseServer: AreaPlugin = {
  area: 'purchase',
  layer: Layer.mergeAll(checkoutRoutes, contractRoutes, auctions),
};
