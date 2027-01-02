import { Effect } from 'effect';
import { METRICS, MetricName } from '@marketplace/core/reporting/util';
import { Forbidden } from '@marketplace/server/http';
import { domains } from '@marketplace/server/domains';
import { allowedTo, can, signedIn } from '@marketplace/server/session';

/** Areas in which a seller looks at their own business. */
export const FOR_SELLERS = ['insights', 'selling', 'earnings', 'advertising'];

/**
 * The numbers of the whole market, by the part of the business that works with
 * them. Whoever looks after sales has no business with the cost of an account.
 */
export const MARKET_NUMBERS: Readonly<Record<string, readonly MetricName[]>> = {
  'analytics/health': [
    'visitors',
    'orders',
    'new-listings',
    'open-claims',
    'revenue',
    'answer-time',
  ],
  'analytics/sales': ['revenue', 'orders', 'average-order', 'refunds'],
  'analytics/acquisition': ['new-visitors', 'sign-ups', 'cost-per-account'],
  'analytics/funnels': [
    'impressions',
    'views',
    'bag-adds',
    'checkouts',
    'orders',
  ],
  'analytics/search-quality': [
    'searches',
    'missed-searches',
    'search-clicks',
    'impressions',
  ],
  'analytics/supply': ['new-listings', 'searches', 'sell-through'],
  'analytics/cohorts': ['repeat-buyers', 'sign-ups'],
  'analytics/seller-performance': ['active-sellers', 'answer-time', 'revenue'],
  'analytics/widget-performance': ['widget-views', 'widget-clicks'],
  'analytics/service-quality': ['cases', 'claims', 'answer-time'],
  'analytics/dashboards': [
    'revenue',
    'orders',
    'average-order',
    'visitors',
    'sign-ups',
    'new-listings',
    'searches',
    'missed-searches',
    'active-sellers',
    'open-claims',
    'answer-time',
    'repeat-buyers',
  ],
};

/** Whose numbers somebody gets: everybody's, or those of one seller. */
export type Audience = { readonly sellerId?: string };

/**
 * @param module who asks, such as `analytics/sales`. Its permission decides.
 *   Without one it is a seller who looks at their own numbers
 */
export const audienceOf = Effect.fnUntraced(function* (
  metric: string,
  module?: string,
) {
  const { user, sellerId } = yield* signedIn;
  if (module && Object.hasOwn(MARKET_NUMBERS, module)) {
    const theirs: readonly string[] = MARKET_NUMBERS[module];
    yield* mayView(module);
    if (!theirs.includes(metric)) return yield* refuse();
    const everybody: Audience = {};
    return everybody;
  }
  if (module) {
    if (!FOR_SELLERS.includes(module.split('/')[0])) return yield* refuse();
    yield* mayView(module);
  }
  const sells = user.permissions.some((one) =>
    FOR_SELLERS.includes(one.split('.')[0]),
  );
  if (!sellerId || !sells) return yield* refuse();
  const theirOwn: Audience = { sellerId };
  return theirOwn;
});

/** What somebody can ask for: numbers of the market, and of their own shop. */
export const metricsFor = Effect.map(signedIn, (visitor) =>
  domains
    .filter(({ view }) => can(visitor, view))
    .flatMap(({ module }) => {
      if (Object.hasOwn(MARKET_NUMBERS, module)) {
        return { module, metrics: MARKET_NUMBERS[module] };
      }
      const isOwn =
        visitor.sellerId && FOR_SELLERS.includes(module.split('/')[0]);
      return isOwn ? { module, metrics: Object.keys(METRICS) } : [];
    }),
);

const mayView = Effect.fnUntraced(function* (module: string) {
  const domain = domains.find((domain) => domain.module === module);
  if (!domain) return yield* refuse();
  yield* allowedTo(domain.view);
});

const refuse = () =>
  new Forbidden({ message: "You don't have access to these numbers" });
