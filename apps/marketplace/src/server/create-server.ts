import compress from '@fastify/compress';
import fastify, { FastifyInstance, FastifyServerOptions } from 'fastify';
import { ApiOptions, api } from './api';
import { setSecurityHeaders } from '@marketplace/server/http';
import { PagesOptions, pages } from './pages';

export interface ServerOptions extends ApiOptions {
  readonly pages?: PagesOptions;
  readonly logger?: FastifyServerOptions['logger'];
  /** Whose word to take for who is asking, and whether over https. */
  readonly trustProxy?: FastifyServerOptions['trustProxy'];
}

/** The one server of this app: its data under `/api`, and its pages. */
export function createServer({
  pages: pagesOptions,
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
  // Pages, answers and files alike: a page is a tenth of its size after it.
  app.register(compress);
  app.register(api, { prefix: '/api', ...options });
  if (pagesOptions) app.register(pages, pagesOptions);
  return app;
}
