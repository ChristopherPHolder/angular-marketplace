import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import {
  BreakdownPart,
  DateRange,
  MetricReport,
  countDays,
  daysIn,
  previousRange,
} from '@marketplace/core/reporting/util';
import { HttpError } from '../http/http-error';
import { requireSignedIn } from '../session/visitor';
import { onDay, partOf, together } from './made-up-metric';
import { madeUpNumber } from './made-up-number';

const LONGEST_RANGE = 731;
/** Areas whose people work with numbers. */
const AREAS = ['insights', 'analytics', 'selling', 'earnings', 'advertising'];

const PARTS: Readonly<Record<string, readonly string[]>> = {
  country: ['Germany', 'Spain', 'Austria', 'Switzerland', 'Italy', 'France'],
  device: ['Phone', 'Desktop', 'Tablet'],
  source: ['Search engines', 'Direct', 'Newsletter', 'Social media', 'Ads'],
};
const OTHER_PARTS = ['First', 'Second', 'Third', 'Fourth', 'Fifth'];

const name = { type: 'string', pattern: '^[a-z][a-z0-9-]{0,60}$' } as const;
const day = { type: 'string', format: 'date' } as const;
const number = { type: 'number' } as const;

const querystring = {
  type: 'object',
  required: ['from', 'to'],
  properties: { from: day, to: day },
  additionalProperties: { type: 'string', maxLength: 200 },
} as const;

const report = {
  type: 'object',
  required: ['metric', 'range', 'days', 'value', 'before'],
  properties: {
    metric: { type: 'string' },
    range: {
      type: 'object',
      properties: { from: { type: 'string' }, to: { type: 'string' } },
    },
    days: { type: 'array', items: number },
    value: number,
    before: number,
  },
} as const;

const breakdown = {
  type: 'array',
  items: {
    type: 'object',
    properties: { label: { type: 'string' }, value: number, before: number },
  },
} as const;

type Query = DateRange & Readonly<Record<string, string>>;
type Asked<Params> = FastifyRequest<{ Params: Params; Querystring: Query }>;

/**
 * `GET /reports/:metric` and `/reports/:metric/by/:part`. The numbers are made
 * up, and the same every time somebody asks.
 */
export const reportRoutes: FastifyPluginAsync = async (app) => {
  app.addHook('onRequest', async ({ visitor }) => {
    const { user } = requireSignedIn(visitor);
    if (!user.permissions.some((one) => AREAS.includes(one.split('.')[0]))) {
      throw new HttpError(403, "You don't have access to these numbers");
    }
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
    async (request): Promise<MetricReport> => {
      const { metric } = request.params;
      const { range, about } = read(request);
      const days = daysIn(range).map((one) => onDay(metric, about, one));
      const before = daysIn(previousRange(range)).map((one) =>
        onDay(metric, about, one),
      );
      return {
        metric,
        range,
        days,
        value: together(metric, days),
        before: together(metric, before),
      };
    },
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
    async (request): Promise<BreakdownPart[]> => {
      const { metric, part } = request.params;
      const { range, about } = read(request);
      const whole = together(
        metric,
        daysIn(range).map((one) => onDay(metric, about, one)),
      );
      const labels = Object.hasOwn(PARTS, part) ? PARTS[part] : OTHER_PARTS;
      return labels.map((label, index) => {
        const share = 0.45 * 0.6 ** index;
        const change = madeUpNumber(`${metric} ${label} ${about}`, 0.8, 1.2);
        return {
          label,
          value: partOf(metric, whole, share),
          before: partOf(metric, whole * change, share),
        };
      });
    },
  );
};

function read({ query, currentMarket }: Asked<unknown>) {
  const { from, to, ...scope } = query;
  const range = { from, to };
  const days = countDays(range);
  if (days <= 0 || days > LONGEST_RANGE) {
    throw new HttpError(400, 'Choose another period');
  }
  const about = `${currentMarket?.configuration.market} ${JSON.stringify(scope)}`;
  return { range, about };
}
