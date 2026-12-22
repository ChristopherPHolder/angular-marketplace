import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import {
  BreakdownPart,
  ComparedWith,
  DateRange,
  MetricReport,
  countDays,
} from '@marketplace/core/reporting/util';
import { HttpError, sourceId } from '@marketplace/server/http';
import { requireSignedIn } from '@marketplace/server/session';
import { STEPS, Subject, count, countParts } from './count';
import { audienceOf } from './report-access';

const LONGEST_RANGE = 731;
const COMPARISONS: readonly ComparedWith[] = ['before', 'last-year', 'similar'];

const name = { type: 'string', pattern: '^[a-z][a-z0-9-]{0,60}$' } as const;
const day = { type: 'string', format: 'date' } as const;
const number = { type: 'number' } as const;

const querystring = {
  type: 'object',
  required: ['from', 'to'],
  properties: {
    from: day,
    to: day,
    /** Who asks, such as `analytics/sales`. */
    module: { type: 'string', pattern: '^[a-z-]+/[a-z-]+$' },
    against: { type: 'string', enum: COMPARISONS },
    listing: sourceId,
    category: sourceId,
    seller: sourceId,
    channel: name,
  },
  // Nobody should think that a number is about something it isn't.
  additionalProperties: false,
} as const;

/** Nothing was measured on days to come. */
const numberOrNothing = { type: ['number', 'null'] };
const report = {
  type: 'object',
  required: ['metric', 'range', 'days', 'value', 'before'],
  properties: {
    metric: { type: 'string' },
    range: {
      type: 'object',
      properties: { from: { type: 'string' }, to: { type: 'string' } },
    },
    days: { type: 'array', items: numberOrNothing },
    daysBefore: { type: 'array', items: numberOrNothing },
    about: { type: 'string' },
    value: number,
    before: number,
  },
} as const;

const breakdown = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      id: { type: 'string' },
      label: { type: 'string' },
      value: number,
      before: number,
    },
  },
} as const;

/** What a number can be about: one listing, or one channel. */
const SCOPES = ['listing', 'category', 'seller', 'channel'] as const;

type Query = DateRange &
  Readonly<
    Partial<Record<'module' | (typeof SCOPES)[number], string>> & {
      against?: ComparedWith;
    }
  >;
type Asked<Params> = FastifyRequest<{ Params: Params; Querystring: Query }>;

/**
 * `GET /reports/:metric` and `/reports/:metric/by/:part`. The numbers are made
 * up, and the same every time somebody asks. A seller gets their own.
 */
export const reportRoutes: FastifyPluginAsync = async (app) => {
  app.addHook('onRequest', async ({ visitor }) => {
    requireSignedIn(visitor);
  });

  app.get<{ Params: { metric: string }; Querystring: Query }>(
    '/:metric',
    {
      schema: {
        params: { type: 'object', properties: { metric: name } },
        querystring,
        response: { 200: report },
      },
    },
    async (request): Promise<MetricReport> =>
      count(subjectOf(request, request.params.metric)),
  );

  app.get<{ Params: { metric: string; part: string }; Querystring: Query }>(
    '/:metric/by/:part',
    {
      schema: {
        params: { type: 'object', properties: { metric: name, part: name } },
        querystring,
        response: { 200: breakdown },
      },
    },
    async (request): Promise<readonly BreakdownPart[]> => {
      const { metric, part } = request.params;
      const { visitor, query } = request;
      // The steps to an order are numbers of their own.
      if (part === 'step') {
        for (const [step] of STEPS) audienceOf(visitor, step, query.module);
      }
      return countParts(subjectOf(request, metric), part);
    },
  );
};

function subjectOf(
  { query, visitor, currentMarket: market }: Asked<unknown>,
  metric: string,
): Subject {
  const audience = audienceOf(visitor, metric, query.module);
  if (!market) throw new HttpError(404, "This market doesn't exist");
  const range = { from: query.from, to: query.to };
  const days = countDays(range);
  if (days <= 0 || days > LONGEST_RANGE) {
    throw new HttpError(400, 'Choose another period');
  }
  if (query.against === 'similar' && !audience.sellerId) {
    throw new HttpError(400, 'A market has no others like it');
  }
  const by = SCOPES.find((scope) => query[scope] !== undefined);
  return {
    metric,
    market,
    audience,
    range,
    against: query.against ?? 'before',
    ...(by ? { only: { by, id: query[by] ?? '' } } : {}),
  };
}
