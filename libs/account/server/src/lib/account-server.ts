import { AreaPlugin } from '@marketplace/server/plugins';
import { loyaltyRoutes } from './loyalty/loyalty-routes';
import { privacyRoutes } from './privacy/privacy-routes';

/** What people do with their account that is more than changing a record. */
export const accountServer: AreaPlugin = async (app, options) => {
  await app.register(loyaltyRoutes, { ...options, prefix: '/loyalty' });
  await app.register(privacyRoutes, { ...options, prefix: '/privacy' });
};
