import { Effect } from 'effect';
import { BreakdownPart, MetricReport } from '@marketplace/core/reporting/util';
import { NotFound, Unreadable } from '@marketplace/server/http';
import { indexBy } from '@marketplace/toolkit/collections';
import { countRecorded, splitRecorded } from './count-recorded';
import { Folded } from './happened';
import { makeUp, makeUpParts } from './make-up';
import { recordedAs } from './recorded';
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
  };
});

const countBoth = Effect.fnUntraced(function* (
  subject: Subject,
  share?: number,
): Effect.fn.Return<Compared<Folded>, Refused> {
  if (subject.metric === CONVERSION) {
    const orders = yield* countBoth({ ...subject, metric: 'orders' }, share);
    const views = yield* countBoth({ ...subject, metric: 'views' }, share);
    const both = (side: keyof Compared<Folded>): Folded => ({
      value: perHundred(orders[side].value, views[side].value) ?? 0,
      days: orders[side].days.map((one, index) =>
        perHundred(one, views[side].days[index]),
      ),
    });
    return { now: both('now'), before: both('before') };
  }
  const recorded = recordedAs(subject.metric);
  return yield* recorded
    ? countRecorded(subject, recorded)
    : makeUp(subject, share);
});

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
  const recorded = recordedAs(subject.metric);
  if (recorded) return yield* splitRecorded(subject, recorded, by);
  const { value, before } = yield* count(subject);
  return yield* makeUpParts(
    subject,
    { now: { value, days: [] }, before: { value: before, days: [] } },
    by,
  );
});

/** Nothing on a day nobody came by. */
const perHundred = (orders: number | null, views: number | null) =>
  orders === null || !views
    ? null
    : Math.min(100, Math.round((orders / views) * 1000) / 10);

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
