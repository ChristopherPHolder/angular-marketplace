import type { AreaPlugin } from '@marketplace/server/plugins';
import { takeOverLateClaims } from './late-claims';
import { tellAboutOrders } from './tell-about-orders';

const HOUR = 3_600_000;

/** What happens after an order without anybody asking for it. */
export const ordersServer: AreaPlugin = async (app, { markets, listen }) => {
  listen(tellAboutOrders);

  const clock = setInterval(() => {
    for (const market of markets()) {
      takeOverLateClaims(market).catch((error: unknown) =>
        app.log.error(error, 'looking for late claims'),
      );
    }
  }, HOUR);
  app.addHook('onClose', async () => clearInterval(clock));
};
