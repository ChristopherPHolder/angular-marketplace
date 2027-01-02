import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { countDays } from '@marketplace/core/reporting/util';
import {
  Unreadable,
  day,
  maybe,
  oneOf,
  refusals,
  sourceId,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  Markets,
  marketOfVisitor,
  noMarket,
} from '@marketplace/server/open-market';
import { Access, FromVisitor, whenSignedIn } from '@marketplace/server/session';
import { Traffic } from '@marketplace/server/tracking';
import { STEPS, count, countParts } from './count';
import { audienceOf, metricsFor } from './report-access';
import { Subject, canCountPeople } from './subject';

const LONGEST_RANGE = 731;
/** What a number can be about: one listing, or one channel. */
const SCOPES = ['listing', 'category', 'seller', 'channel'] as const;

const name = Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]{0,60}$/));

const Query = Schema.Struct({
  from: day,
  to: day,
  /** Who asks, such as `analytics/sales`. */
  module: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z-]+\/[a-z-]+$/)),
  ),
  against: Schema.optionalKey(oneOf(['before', 'last-year', 'similar'])),
  listing: Schema.optionalKey(sourceId),
  category: Schema.optionalKey(sourceId),
  seller: Schema.optionalKey(sourceId),
  channel: Schema.optionalKey(name),
});

/** Nothing was measured on days to come. */
const days = Schema.Array(Schema.NullOr(Schema.Finite));

const Report = Schema.Struct({
  metric: Schema.String,
  range: Schema.Struct({ from: Schema.String, to: Schema.String }),
  days,
  daysBefore: maybe(days),
  about: maybe(Schema.String),
  value: Schema.Finite,
  before: Schema.Finite,
  isUnknown: Schema.optionalKey(Schema.Literal(true)),
});

const Part = Schema.Struct({
  id: maybe(Schema.String),
  label: Schema.String,
  value: Schema.Finite,
  before: maybe(Schema.Finite),
});

const ReportsApi = HttpApi.make('reports').add(
  HttpApiGroup.make('reports')
    .add(
      HttpApiEndpoint.get('metrics', '/', {
        success: Schema.Array(
          Schema.Struct({
            module: Schema.String,
            metrics: Schema.Array(Schema.String),
          }),
        ),
        error: refusals,
      }).annotate(
        Does,
        'The numbers there are for the person, by the `module` that `reports.whole` needs with each',
      ),
      HttpApiEndpoint.get('whole', '/:metric', {
        params: { metric: name },
        query: Query,
        success: Report,
        error: refusals,
      }).annotate(
        Does,
        'A number of the market or the shop, such as `revenue`, `orders` or `visitors`: in all, day by day, and compared with the time before. `reports.metrics` has the names and the `module` to send with each',
      ),
      HttpApiEndpoint.get('parts', '/:metric/by/:part', {
        params: { metric: name, part: name },
        query: Query,
        success: Schema.Array(Part),
        error: refusals,
      }).annotate(
        Does,
        'The same number split up, such as `revenue` by `category`, `channel`, `listing` or `seller`',
      ),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix('/api/reports')
    .middleware(FromVisitor),
);

interface ReportOptions {
  /** Markets with real people in them. Nothing is made up there. */
  readonly hasRealPeople?: (market: string) => boolean;
}

const handlers = ({ hasRealPeople = () => false }: ReportOptions) =>
  HttpApiBuilder.group(
    ReportsApi,
    'reports',
    Effect.fnUntraced(function* (all) {
      const markets = yield* Markets;
      const traffic = yield* Traffic;
      const subjectOf = Effect.fnUntraced(function* (
        query: typeof Query.Type,
        metric: string,
      ) {
        const audience = yield* audienceOf(metric, query.module);
        const market = yield* Effect.provideService(
          marketOfVisitor,
          Markets,
          markets,
        );
        if (!market) return yield* noMarket();
        const { from, to, against = 'before' } = query;
        const days = countDays({ from, to });
        if (days <= 0 || days > LONGEST_RANGE) {
          return yield* new Unreadable({ message: 'Choose another period' });
        }
        if (against === 'similar' && !audience.sellerId) {
          return yield* new Unreadable({
            message: 'A market has no others like it',
          });
        }
        const by = SCOPES.find((scope) => query[scope] !== undefined);
        const subject: Subject = {
          metric,
          market,
          audience,
          range: { from, to },
          against,
          ...(canCountPeople(yield* market.configuration)
            ? { counted: yield* traffic.of(market.name) }
            : {}),
          hasRealPeople: hasRealPeople(market.name),
          ...(by ? { only: { by, id: query[by] ?? '' } } : {}),
        };
        return subject;
      });

      return all
        .handle('metrics', () => metricsFor)
        .handle('whole', ({ params, query }) =>
          Effect.flatMap(subjectOf(query, params.metric), count),
        )
        .handle(
          'parts',
          Effect.fnUntraced(function* ({ params: { metric, part }, query }) {
            // The steps to an order are numbers of their own.
            if (part === 'step') {
              for (const [step] of STEPS) yield* audienceOf(step, query.module);
            }
            return yield* countParts(yield* subjectOf(query, metric), part);
          }),
        );
    }),
  );

/**
 * `GET /reports/:metric` and `/reports/:metric/by/:part`. What the market has
 * records of is counted, such as orders, and so is what browsers tell us, such
 * as who looked. A seller gets their own.
 *
 * A demo starts with a past that is made up, and the same every time somebody
 * asks. Where people are real, a report says that nobody counts something.
 */
export const reportRoutes = (options: ReportOptions = {}) =>
  routesOf(ReportsApi).pipe(Layer.provide(handlers(options)));
