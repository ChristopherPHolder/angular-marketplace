import {
  BreakdownPart,
  ComparedWith,
  DateRange,
  MetricReport,
  comparedRange,
  daysIn,
  toDay,
} from '@marketplace/core/reporting/util';
import { HttpError } from '@marketplace/server/http';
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
export async function count(subject: Subject): Promise<MetricReport> {
  const { metric, range, against } = subject;
  const only = await findOnly(subject);
  const today = toDay(new Date());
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
  return {
    metric,
    range,
    days,
    daysBefore,
    value: together(metric, days),
    before: together(metric, daysBefore),
    ...(only ? { about: only.part.label } : {}),
  };
}

/** The same number in parts, the largest first. */
export async function countParts(
  subject: Subject,
  by: string,
): Promise<readonly BreakdownPart[]> {
  if (by === 'step') return countSteps(subject);
  const { metric, market, audience } = subject;
  const [{ value, before, about }, parts] = await Promise.all([
    count(subject),
    partsBy(by, metric, market, audience),
  ]);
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
}

function countSteps(subject: Subject): Promise<readonly BreakdownPart[]> {
  return Promise.all(
    STEPS.map(async ([metric, label]) => {
      const { value, before } = await count({ ...subject, metric });
      return { label, value, before };
    }),
  );
}

/** The one part it is about, and how much of the whole that is. */
async function findOnly({ only, metric, market, audience }: Subject) {
  if (!only) return undefined;
  const found = await findPart(only.by, only.id, metric, market, audience);
  // Nobody hears whether it is somebody else's.
  if (!found) throw new HttpError(404, "This doesn't exist");
  return {
    part: found.part,
    share: shareOf(found.index, Math.max(found.count, 1)),
  };
}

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
  `${market.configuration.market} ${audience.sellerId ?? 'everybody'}`;
