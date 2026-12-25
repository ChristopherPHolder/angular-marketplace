import fastify, { FastifyInstance, FastifyServerOptions } from 'fastify';
import { ApiOptions, api } from './api';
import { setSecurityHeaders } from '@marketplace/server/http';
import { OpenMarket } from '@marketplace/server/open-market';
import { oldAddressesIn, serveMarketFiles } from './markets/market-folder';
import { OldAddresses } from './old-addresses';
import { PagesOptions, servePages } from './pages';

export interface ServerOptions extends ApiOptions {
  readonly pages?: PagesOptions;
  /** Where the markets of your own are, with their pictures. */
  readonly marketsFolder?: string;
  readonly logger?: FastifyServerOptions['logger'];
  /** Whose word to take for who is asking, and whether over https. */
  readonly trustProxy?: FastifyServerOptions['trustProxy'];
}

/** The one server of this app: its data under `/api`, and its pages. */
export function createServer({
  pages,
  marketsFolder,
  logger = false,
  trustProxy = false,
  ...options
}: ServerOptions): FastifyInstance {
  const app = fastify({
    logger,
    trustProxy,
    // Ids of other systems can be long.
    routerOptions: { maxParamLength: 300 },
    // A form can hold a text, a number or a list in the same place.
    ajv: { customOptions: { allowUnionTypes: true } },
  });
  app.addHook('onRequest', setSecurityHeaders);
  let open: ReadonlyMap<string, OpenMarket> = new Map();
  app.register(api, {
    prefix: '/api',
    ...options,
    onOpen: (markets) => (open = markets),
  });
  serveMarketFiles(app, marketsFolder);
  const old = new OldAddresses({
    configurations: () => [...open.values()].map((one) => one.configuration),
    copied: (market) => oldAddressesIn(marketsFolder, market),
  });
  if (pages) servePages(app, pages, (url, host) => old.find(url, host));
  return app;
}
