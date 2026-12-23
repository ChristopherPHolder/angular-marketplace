import { AreaPlugin } from '@marketplace/server/plugins';
import { checkBusinessAgain, openShop } from './shops';
import { teamRoutes } from './team-routes';

/** What only a shop's own people can do for it, and what happens once the market lets one in. */
export const sellingServer: AreaPlugin = async (app, { marketOf, listen }) => {
  teamRoutes(app, { marketOf });
  listen(openShop);
  listen(checkBusinessAgain);
};
