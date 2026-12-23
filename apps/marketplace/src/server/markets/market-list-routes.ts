import { FastifyPluginAsync } from 'fastify';
import { HttpError, anyObject } from '@marketplace/server/http';
import {
  can,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import { NewMarket, defineMarket, newMarketSchema } from './define-market';
import { MarketDefinition } from '@marketplace/server/markets';
import { OpenMarket } from './open-market';
import { presets as allPresets } from '@marketplace/server/markets';
import { summarize, summary } from './summarize';

const presets = Object.values(allPresets);

const preset = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    about: { type: 'string' },
    configuration: anyObject,
  },
} as const;

export interface MarketListOptions {
  readonly markets: Map<string, OpenMarket>;
  /** Makes it run. */
  readonly start: (definition: MarketDefinition) => OpenMarket;
}

/** `/markets` and `/presets`: every market of this server, and what new ones start from. */
export const marketListRoutes: FastifyPluginAsync<MarketListOptions> = async (
  app,
  { markets, start },
) => {
  app.get(
    '/markets',
    { schema: { response: { 200: { type: 'array', items: summary } } } },
    async (_request, reply) => {
      // A browser asks again: whoever just opened a market wants to see it.
      reply.header('Cache-Control', 'public, max-age=0, s-maxage=60');
      return [...markets.values()].map(summarize);
    },
  );

  app.post<{ Body: NewMarket }>(
    '/markets',
    { schema: { body: newMarketSchema, response: { 201: summary } } },
    async ({ body, visitor }, reply) => {
      requirePermission(visitor, 'studio.markets.manage');
      if (markets.has(body.market)) {
        throw new HttpError(409, 'There is a market at this address already');
      }
      const like = markets.get(body.like);
      const preset = presets.find(({ name }) => name === body.preset);
      if (!like || !preset) {
        throw new HttpError(400, 'Nothing to start this market from');
      }
      const market = start(defineMarket(body, preset, like));
      markets.set(body.market, market);
      return reply.code(201).send(summarize(market));
    },
  );

  app.get(
    '/presets',
    { schema: { response: { 200: { type: 'array', items: preset } } } },
    async ({ visitor }) => {
      requireSignedIn(visitor);
      if (
        !['presets', 'markets'].some((of) => can(visitor, `studio.${of}.view`))
      ) {
        throw new HttpError(403, "You don't have access to this");
      }
      return presets;
    },
  );
};
