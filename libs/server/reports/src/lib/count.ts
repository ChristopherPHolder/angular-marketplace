import { DateTime, Effect } from 'effect';
import {
  BreakdownPart,
  ComparedWith,
  DateRange,
  MetricReport,
  comparedRange,
  daysIn,
  toDay,
} from '@marketplace/core/reporting/util';
import { NotFound, Unreadable } from '@marketplace/server/http';
import { OpenMarket } from '@marketplace/server/open-market';
import { onDay, partOf, together } from './made-up-metric';
import { madeUpNumber } from './made-up-number';
import { Audience } from './report-access';
import { findPart, partsBy } from './report-parts';

/** How many parts of a number are shown. */
const HOW_MANY = 8;
/** Everybody together sells more than one of them. */
const WHOLE_MARKET = 45;

/** Everything else is unknown until it happened. */
const FORECASTS = ['demand', 'supply'];

/** What a number is about. */
export interface Subject {
  readonly metric: string;
  readonly market: OpenMarket;
  readonly audience: Audience;
  readonly range: DateRange;
  readonly against: ComparedWith;
  /** Only one part of it: `{ by: 'listing', id: 'demo:4' }`. */
  readonly only?: { readonly by: string; readonly id: string };
}

/** On the way to an order, everybody who gets further was here as well. */
export const STEPS = [
  ['impressions', 'Saw it'],
  ['views', 'Opened it'],
  ['bag-adds', 'Put it in the bag'],
  ['checkouts', 'Started to pay'],
  ['orders', 'Paid'],
] as const;

/** One number over time. */
export const count = Effect.fn('count')(function* (subject: Subject) {
  const { metric, range, against } = subject;
  const only = yield* findOnly(subject);
  const today = toDay(DateTime.toDate(yield* DateTime.now));
  const daysOf = (days: DateRange, about: Subject) =>
    daysIn(days).map((day) => {
      if (day > today && !FORECASTS.includes(metric)) return null;
      const whole = wholeOn(about, metric, day);
      return only ? partOf(metric, whole, only.share) : whole;
    });
  const days = daysOf(range, subject);
  const daysBefore = daysOf(
    comparedRange(range, against),
    // What shops like this one have on average. Nobody hears which they are.
    against === 'similar'
      ? { ...subject, audience: { sellerId: 'similar' } }
      : subject,
  );
  const report: MetricReport = {
    metric,
    range,
    days,
    daysBefore,
    value: together(metric, days),
    before: together(metric, daysBefore),
    ...(only ? { about: only.part.label } : {}),
  };
  return report;
});

/** The same number in parts, the largest first. */
export const countParts = Effect.fn('countParts')(function* (
  subject: Subject,
  by: string,
): Effect.fn.Return<readonly BreakdownPart[], NotFound | Unreadable> {
  if (by === 'step') return yield* countSteps(subject);
  const { metric } = subject;
  const [{ value, before, about }, parts] = yield* Effect.all(
    [count(subject), partsBy(by, subject)],
    { concurrency: 'unbounded' },
  );
  const shares = parts.map((_, index) => shareOf(index, parts.length));
  // Some grew and some didn't, but together they are what the whole was.
  const moved = parts.map(({ label }, index) => {
    const key = `${metric} ${label} ${about ?? ''} ${keyOf(subject)}`;
    return shares[index] * madeUpNumber(key, 0.8, 1.2);
  });
  const all = moved.reduce((sum, one) => sum + one, 0);
  return parts.slice(0, HOW_MANY).map(({ id, label }, index) => ({
    id,
    label,
    value: partOf(metric, value, shares[index]),
    before: partOf(metric, before, moved[index] / all),
  }));
});

const countSteps = (subject: Subject) =>
  Effect.forEach(
    STEPS,
    ([metric, label]) =>
      Effect.map(count({ ...subject, metric }), ({ value, before }) => ({
        label,
        value,
        before,
      })),
    { concurrency: 'unbounded' },
  );

/** The one part it is about, and how much of the whole that is. */
const findOnly = Effect.fnUntraced(function* (subject: Subject) {
  const { only } = subject;
  if (!only) return undefined;
  const found = yield* findPart(only.by, only.id, subject);
  // Nobody hears whether it is somebody else's.
  if (!found) return yield* new NotFound();
  return {
    part: found.part,
    share: shareOf(found.index, Math.max(found.count, 1)),
  };
});

/** Each part has a bit less than the one before, and all of them are the whole. */
function shareOf(index: number, count: number): number {
  const factor = 0.72;
  return (factor ** index * (1 - factor)) / (1 - factor ** count);
}

function wholeOn(subject: Subject, metric: string, day: string): number {
  const size = subject.audience.sellerId ? 1 : WHOLE_MARKET;
  return onDay(metric, keyOf(subject), day, size);
}

const keyOf = ({ market, audience }: Subject) =>
  `${market.name} ${audience.sellerId ?? 'everybody'}`;
