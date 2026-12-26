import { AreaPlugin } from '@marketplace/server/plugins';
import { contractRoutes } from './contracts/contract-routes';

/** What two people sign. What each of them may do is checked here, not in a browser. */
export const purchaseServer: AreaPlugin = {
  area: 'purchase',
  layer: contractRoutes,
};
