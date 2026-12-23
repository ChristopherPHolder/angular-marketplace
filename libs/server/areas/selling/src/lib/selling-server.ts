import { AreaPlugin } from '@marketplace/server/plugins';
import { checkBusinessAgain, openShop } from './shops';
import { teamRoutes } from './team-routes';
import { tradeRoutes } from './trade-routes';

/** What only a shop's own people can do for it, what follows from a sale, and what happens once the market lets a shop in. */
export const sellingServer: AreaPlugin = async (app, api) => {
  const { marketOf, listen } = api;
  teamRoutes(app, { marketOf });
  listen(openShop);
  listen(checkBusinessAgain);
  await tradeRoutes(app, api);
};
