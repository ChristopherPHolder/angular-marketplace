import { FastifyPluginAsync } from 'fastify';
import { HttpError, anyObject } from '@marketplace/server/http';
import {
  can,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import { NewMarket, defineMarket, newMarketSchema } from './define-market';
import {
  MarketDefinition,
  presets as allPresets,
} from '@marketplace/server/markets';
import { OpenMarket } from '@marketplace/server/open-market';
import { Records } from '@marketplace/toolkit/storage';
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
  /** Where the markets opened here are kept, to open them again. */
  readonly saved?: Records<NewMarket>;
}

/**
 * A market that starts from a preset and does business like one that runs, or
 * nothing when one of the two isn't there.
 */
export function openNewMarket(
  wanted: NewMarket,
  { markets, start }: Pick<MarketListOptions, 'markets' | 'start'>,
): OpenMarket | undefined {
  const like = markets.get(wanted.like);
  const preset = presets.find(({ name }) => name === wanted.preset);
  if (!like || !preset) return undefined;
  const market = start(defineMarket(wanted, preset, like));
  markets.set(wanted.market, market);
  return market;
}

/** `/markets` and `/presets`: every market of this server, and what new ones start from. */
export const marketListRoutes: FastifyPluginAsync<MarketListOptions> = async (
  app,
  { markets, start, saved },
) => {
  // In the order they were opened: one may be like an earlier one.
  for (const [address, wanted] of saved?.entries() ?? []) {
    if (!markets.has(address)) openNewMarket(wanted, { markets, start });
  }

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
      const market = openNewMarket(body, { markets, start });
      if (!market) {
        throw new HttpError(400, 'Nothing to start this market from');
      }
      saved?.set(body.market, body);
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
