import { FastifyPluginAsync } from 'fastify';
import { SearchSource } from '@marketplace/core/search/contract';
import { SearchResult, fromSearchParams } from '@marketplace/core/search/util';
import { Item } from '../data/entity-access';
import { ENTITY_RULES } from '../data/entity-rules';
import { HttpError } from '../http/http-error';
import { item } from '../http/schemas';
import { OpenMarket } from '../markets/open-market';

const PAGE_SIZE = 24;
const LAST_PAGE = 500;
const SUGGESTIONS = 8;

const result = {
  type: 'object',
  required: ['items', 'total', 'pageSize', 'facets'],
  properties: {
    items: { type: 'array', items: item },
    total: { type: 'integer' },
    pageSize: { type: 'integer' },
    facets: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          options: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                value: { type: 'string' },
                count: { type: 'integer' },
              },
            },
          },
        },
      },
    },
  },
} as const;

/**
 * `GET /search` with the parameters of `toSearchParams()`, and
 * `GET /suggestions?text=`. The index says what fits and in which order; the
 * details come from the source each listing belongs to.
 */
export const searchRoutes: FastifyPluginAsync = async (app) => {
  app.get<{ Querystring: Readonly<Record<string, unknown>> }>(
    '/search',
    {
      schema: {
        // Which filters there are is up to the market, so only their size is checked.
        querystring: {
          type: 'object',
          maxProperties: 60,
          additionalProperties: { type: 'string', maxLength: 2000 },
        },
        response: { 200: result },
      },
    },
    async ({ market, query }): Promise<SearchResult<Item>> => {
      const wanted = fromSearchParams(query);
      const found = await indexOf(market).search({
        ...wanted,
        text: wanted.text.slice(0, 200),
        page: Math.min(wanted.page, LAST_PAGE),
        market: market.configuration.market,
        pageSize: PAGE_SIZE,
        facets: facetsOf(market),
      });
      const listings = await market.data.find('listing', found.items);
      // An index is always a little behind: something may be gone since.
      return { ...found, items: listings.filter(isPublic) };
    },
  );

  app.get<{ Querystring: { text: string } }>(
    '/suggestions',
    {
      schema: {
        querystring: {
          type: 'object',
          properties: { text: { type: 'string', maxLength: 100, default: '' } },
        },
        response: { 200: { type: 'array', items: { type: 'string' } } },
      },
    },
    async ({ market, query }) => {
      const text = query.text.trim();
      const { market: name } = market.configuration;
      return text
        ? indexOf(market).suggest({ market: name, text, limit: SUGGESTIONS })
        : [];
    },
  );
};

function indexOf({ data }: OpenMarket): SearchSource {
  const source = data.service<SearchSource>('search');
  if (!source) throw new HttpError(503, 'Search is not available right now');
  return source;
}

/** Whatever the market lets people pick from a list. */
function facetsOf({ configuration }: OpenMarket): readonly string[] {
  const attributes = Object.values(configuration.catalog).flatMap(
    (type) => type.attributes,
  );
  const lists = attributes.filter(({ filter }) => filter === 'list');
  return [...new Set(lists.map(({ name }) => name))];
}

function isPublic({ status }: Item): boolean {
  const { publicStatuses = [] } = ENTITY_RULES['listing'];
  return publicStatuses.includes(String(status));
}
