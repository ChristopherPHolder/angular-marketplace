import { FastifyInstance, onRequestAsyncHookHandler } from 'fastify';
import { HttpError } from '@marketplace/server/http';
import { OpenMarket } from './open-market';

declare module 'fastify' {
  interface FastifyRequest {
    /** The market in the address. Only below `/markets/:market`. */
    market: OpenMarket;
    /** Where somebody says they are, for addresses without a market. No proof of anything. */
    currentMarket: OpenMarket | undefined;
  }
}

type Markets = ReadonlyMap<string, OpenMarket>;

/** Every request below knows where it was sent from. */
export function knowMarkets(app: FastifyInstance, markets: Markets): void {
  app.decorateRequest('market');
  app.decorateRequest('currentMarket');
  app.addHook('onRequest', async (request) => {
    request.currentMarket = markets.get(String(request.headers['x-market']));
  });
}

/** For everything below `/markets/:market`. */
export const marketInAddress =
  (markets: Markets): onRequestAsyncHookHandler =>
  async (request) => {
    const { market: name } = request.params as { readonly market: string };
    const market = markets.get(name);
    if (!market) throw new HttpError(404, "This market doesn't exist");
    request.market = market;
  };
