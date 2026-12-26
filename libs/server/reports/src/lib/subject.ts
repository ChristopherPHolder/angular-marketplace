import { DateTime, Effect } from 'effect';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  ComparedWith,
  DateRange,
  comparedRange,
  daysIn,
  toDay,
} from '@marketplace/core/reporting/util';
import { OpenMarket } from '@marketplace/server/open-market';
import type { DayCount } from '@marketplace/server/tracking';
import type { Audience } from './report-access';

/** Everything else is unknown until it happened. */
const FORECASTS = ['demand', 'supply'];

/** What a number is about. */
export interface Subject {
  readonly metric: string;
  readonly market: OpenMarket;
  readonly audience: Audience;
  readonly range: DateRange;
  readonly against: ComparedWith;
  /** What browsers told this market so far, unless it never asks people for that. */
  readonly counted?: readonly DayCount[];
  /** Then nothing is made up. */
  readonly hasRealPeople: boolean;
  /** Only one part of it: `{ by: 'listing', id: 'demo:4' }`. */
  readonly only?: { readonly by: string; readonly id: string };
}

/** Whether somebody can say yes to being counted, or doesn't have to. */
export function canCountPeople({
  modules,
  consent: { purposes, before } = {},
}: MarketConfiguration): boolean {
  if (purposes && !purposes.includes('measuring')) return false;
  return before === 'everything' || modules.includes('account/privacy');
}

/** What is counted, and what that is compared with. */
export interface Compared<T> {
  readonly now: T;
  readonly before: T;
}

/** The days on both sides, or `null` for those nobody can know about yet. */
export const daysOf = Effect.fnUntraced(function* ({
  metric,
  range,
  against,
}: Subject) {
  const today = toDay(DateTime.toDate(yield* DateTime.now));
  const known = (days: DateRange) =>
    daysIn(days).map((day) =>
      day > today && !FORECASTS.includes(metric) ? null : day,
    );
  const days: Compared<readonly (string | null)[]> = {
    now: known(range),
    before: known(comparedRange(range, against)),
  };
  return { days, today };
});

/** What a shop has for sale, and what the other shops have: a measure of their size. */
export const listingsOf = Effect.fnUntraced(function* ({
  market,
  audience: { sellerId },
}: Subject) {
  const listings = yield* market.data.all('listing', {
    filters: { status: 'live' },
  });
  const others = listings.filter((one) => one['sellerId'] !== sellerId);
  return {
    own: sellerId ? listings.length - others.length : listings.length,
    others: others.length,
    otherShops: new Set(others.map((one) => one['sellerId'])).size,
  };
});
