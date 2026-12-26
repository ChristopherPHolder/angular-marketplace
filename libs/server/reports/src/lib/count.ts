import { Effect } from 'effect';
import { BreakdownPart, MetricReport } from '@marketplace/core/reporting/util';
import { NotFound, Unreadable } from '@marketplace/server/http';
import { indexBy } from '@marketplace/toolkit/collections';
import { countRecorded, splitRecorded } from './count-recorded';
import { countedAs } from './counted';
import { Folded } from './happened';
import { makeUp, makeUpParts } from './make-up';
import { isGuess, recordedAs } from './recorded';
import { findPart, shareOf } from './report-parts';
import { Compared, Subject } from './subject';

/** How many parts of a number are shown. */
const HOW_MANY = 8;

/** Orders per 100 views. */
const CONVERSION = 'conversion';

/** On the way to an order, everybody who gets further was here as well. */
export const STEPS = [
  ['impressions', 'Saw it'],
  ['views', 'Opened it'],
  ['bag-adds', 'Put it in the bag'],
  ['checkouts', 'Started to pay'],
  ['orders', 'Paid'],
] as const;

type Refused = NotFound | Unreadable;

/** One number over time. */
export const count = Effect.fn('count')(function* (
  subject: Subject,
): Effect.fn.Return<MetricReport, Refused> {
  const { metric, range, only } = subject;
  const found = only && (yield* findPart(only.by, only.id, subject));
  // Nobody hears whether it is somebody else's.
  if (only && !found) return yield* new NotFound();
  const share = found && shareOf(found.index, Math.max(found.count, 1));
  const { now, before } = yield* countBoth(subject, share);
  return {
    metric,
    range,
    days: now.days,
    daysBefore: before.days,
    value: now.value,
    before: before.value,
    ...(found ? { about: found.part.label } : {}),
    ...(isUnknown(subject) ? { isUnknown: true } : {}),
  };
});

/**
 * Where people are real, nothing is made up. That leaves numbers we have no
 * records of, and that no browser tells us.
 */
function isUnknown(subject: Subject): boolean {
  const { metric, hasRealPeople } = subject;
  if (!hasRealPeople) return false;
  if (metric === CONVERSION) return isUnknown({ ...subject, metric: 'views' });
  return isGuess(metric) || !(recordedAs(metric) ?? countedAs(subject));
}

const countBoth = Effect.fnUntraced(function* (
  subject: Subject,
  share?: number,
): Effect.fn.Return<Compared<Folded>, Refused> {
  if (subject.metric === CONVERSION) {
    const orders = yield* countBoth({ ...subject, metric: 'orders' }, share);
    const views = yield* countBoth({ ...subject, metric: 'views' }, share);
    const both = (side: keyof Compared<Folded>): Folded => ({
      value:
        perHundred(
          valueWhile(orders[side], views[side].days),
          views[side].value,
        ) ?? 0,
      days: orders[side].days.map((one, index) =>
        perHundred(one, views[side].days[index]),
      ),
    });
    return { now: both('now'), before: both('before') };
  }
  if (isUnknown(subject)) {
    const { now, before } = yield* makeUp(subject);
    return { now: nothing(now), before: nothing(before) };
  }
  const recorded = recordedAs(subject.metric);
  if (recorded) return yield* countRecorded(subject, recorded);
  const counted = countedAs(subject);
  if (!counted) return yield* makeUp(subject, share);
  const really = yield* countRecorded(subject, counted);
  if (subject.hasRealPeople) return really;
  // A demo has a past, and what happens in it while somebody tries it.
  const madeUp = yield* makeUp(subject, share);
  return {
    now: plus(madeUp.now, really.now),
    before: plus(madeUp.before, really.before),
  };
});

const nothing = ({ days }: Folded): Folded => ({
  value: 0,
  days: days.map(() => null),
});

const plus = (one: Folded, other: Folded): Folded => ({
  value: one.value + other.value,
  days: one.days.map((day, index) =>
    day === null ? null : day + (other.days[index] ?? 0),
  ),
});

/** Only of the days on which the other number was counted as well. */
const valueWhile = (
  { value, days }: Folded,
  others: readonly (number | null)[],
): number =>
  days.some((day, index) => day !== null && others[index] === null)
    ? days.reduce<number>(
        (sum, day, index) => sum + (others[index] === null ? 0 : (day ?? 0)),
        0,
      )
    : value;

/** The same number in parts, the largest first. */
export const countParts = Effect.fn('countParts')(function* (
  subject: Subject,
  by: string,
): Effect.fn.Return<readonly BreakdownPart[], Refused> {
  if (by === 'step') return yield* countSteps(subject);
  return (yield* split(subject, by)).slice(0, HOW_MANY);
});

const split = Effect.fnUntraced(function* (
  subject: Subject,
  by: string,
): Effect.fn.Return<readonly Required<BreakdownPart>[], Refused> {
  if (subject.metric === CONVERSION) {
    const orders = indexBy(
      yield* split({ ...subject, metric: 'orders' }, by),
      ({ id }) => id,
    );
    const views = yield* split({ ...subject, metric: 'views' }, by);
    return views.map((part) => {
      const { value = 0, before = 0 } = orders.get(part.id) ?? {};
      return {
        ...part,
        value: perHundred(value, part.value) ?? 0,
        before: perHundred(before, part.before) ?? 0,
      };
    });
  }
  if (isUnknown(subject)) return [];
  const recorded = recordedAs(subject.metric);
  if (recorded) return yield* splitRecorded(subject, recorded, by);
  const counted = countedAs(subject, by);
  const really = counted ? yield* splitRecorded(subject, counted, by) : [];
  if (subject.hasRealPeople) return really;
  const { value, before } = yield* count({ ...subject, counted: undefined });
  const madeUp = yield* makeUpParts(
    subject,
    { now: { value, days: [] }, before: { value: before, days: [] } },
    by,
  );
  return really.length ? together(madeUp, really) : madeUp;
});

/** Both in one list, each part once. */
function together(
  some: readonly Required<BreakdownPart>[],
  others: readonly Required<BreakdownPart>[],
): readonly Required<BreakdownPart>[] {
  const parts = new Map(some.map((part) => [part.id, part]));
  for (const other of others) {
    const { value = 0, before = 0 } = parts.get(other.id) ?? {};
    parts.set(other.id, {
      ...other,
      value: value + other.value,
      before: before + other.before,
    });
  }
  return [...parts.values()].toSorted((a, b) => b.value - a.value);
}

/** Nothing on a day nobody came by. */
const perHundred = (orders: number | null, views: number | null) =>
  orders === null || !views
    ? null
    : Math.min(100, Math.round((orders / views) * 1000) / 10);

const countSteps = (subject: Subject) =>
  Effect.forEach(
    STEPS.filter(([metric]) => !isUnknown({ ...subject, metric })),
    ([metric, label]) =>
      Effect.map(count({ ...subject, metric }), ({ value, before }) => ({
        label,
        value,
        before,
      })),
    { concurrency: 'unbounded' },
  );
