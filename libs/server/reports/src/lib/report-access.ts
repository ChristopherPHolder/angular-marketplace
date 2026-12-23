import { MetricName } from '@marketplace/core/reporting/util';
import { HttpError } from '@marketplace/server/http';
import { domains } from '@marketplace/server/domains';
import {
  Visitor,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';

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
export function audienceOf(
  visitor: Visitor,
  metric: string,
  module?: string,
): Audience {
  const { user, sellerId } = requireSignedIn(visitor);
  if (module && Object.hasOwn(MARKET_NUMBERS, module)) {
    const isTheirs = (MARKET_NUMBERS[module] as readonly string[]).includes(
      metric,
    );
    requirePermission(visitor, permissionToView(module));
    return isTheirs ? {} : refuse();
  }
  if (module) {
    if (!FOR_SELLERS.includes(module.split('/')[0])) return refuse();
    requirePermission(visitor, permissionToView(module));
  }
  const sells = user.permissions.some((one) =>
    FOR_SELLERS.includes(one.split('.')[0]),
  );
  return sellerId && sells ? { sellerId } : refuse();
}

function permissionToView(module: string): string {
  return domains.find((domain) => domain.module === module)?.view ?? refuse();
}

function refuse(): never {
  throw new HttpError(403, "You don't have access to these numbers");
}
