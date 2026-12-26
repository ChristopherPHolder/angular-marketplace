import { Layer } from 'effect';
import { AreaPlugin } from '@marketplace/server/plugins';
import { loyaltyRoutes } from './loyalty/loyalty-routes';
import { Closings, closeDueAccounts } from './privacy/closings';
import { privacyRoutes } from './privacy/privacy-routes';

/** What people do with their account that is more than changing a record. */
export const accountServer: AreaPlugin = {
  area: 'account',
  layer: Layer.mergeAll(
    loyaltyRoutes,
    Layer.mergeAll(privacyRoutes, closeDueAccounts).pipe(
      Layer.provide(Closings.layer),
    ),
  ),
};
