import { Effect } from 'effect';
import { BreakdownPart } from '@marketplace/core/reporting/util';
import { Unreadable } from '@marketplace/server/http';
import { Folded, Happened, fold } from './happened';
import { Recorded } from './recorded';
import { splitBy } from './report-parts';
import { Compared, Subject, daysOf, listingsOf } from './subject';

/** One number, counted from the records of the market. */
export const countRecorded = Effect.fnUntraced(function* (
  subject: Subject,
  recorded: Recorded,
) {
  const { now, before } = yield* lookUp(subject, recorded);
  const counted: Compared<Folded> = {
    now: now.fold(now.happened),
    before: before.fold(before.happened),
  };
  return counted;
});

/** Every part that had something on either side, the largest first. */
export const splitRecorded = Effect.fnUntraced(function* (
  subject: Subject,
  recorded: Recorded,
  by: string,
) {
  const { now, before } = yield* lookUp(subject, recorded);
  const [parts, partsBefore] = yield* Effect.all([
    splitBy(by, now.happened, subject),
    splitBy(by, before.happened, subject),
  ]);
  return [...new Map([...partsBefore, ...parts])]
    .map(
      ([id, { part }]): Required<BreakdownPart> => ({
        ...part,
        value: now.fold(parts.get(id)?.happened ?? []).value,
        before: before.fold(partsBefore.get(id)?.happened ?? []).value,
      }),
    )
    .filter(({ value, before }) => value > 0 || before > 0)
    .toSorted((a, b) => b.value - a.value || b.before - a.before);
});

/** What happened on one side, and how to make a number of it. */
interface Side {
  readonly happened: readonly Happened[];
  readonly fold: (happened: readonly Happened[]) => Folded;
}

const lookUp = Effect.fnUntraced(function* (
  subject: Subject,
  { folding, since, happened }: Recorded,
): Effect.fn.Return<Compared<Side>, Unreadable> {
  const {
    market: { data },
    audience: { sellerId },
    against,
    only,
  } = subject;
  const { days, today } = yield* daysOf(subject);
  // Where counting starts today, today is the first day.
  const first = since && since < today ? since : today;
  const known = (days: readonly (string | null)[]) =>
    since ? days.map((day) => (day && day >= first ? day : null)) : days;
  const everything = yield* happened({
    data,
    today,
    isOneShop: sellerId !== undefined,
  });
  const all = only
    ? ((yield* splitBy(only.by, everything, subject)).get(only.id)?.happened ??
      [])
    : everything;
  const own = sellerId
    ? all.filter(({ seller }) => seller?.id === sellerId)
    : all;
  const now: Side = {
    happened: own,
    fold: (some) => fold(folding, some, known(days.now)),
  };
  if (against !== 'similar') {
    return {
      now,
      before: {
        happened: own,
        fold: (some) => fold(folding, some, known(days.before)),
      },
    };
  }
  // What one other shop has on average. Nobody hears which they are.
  const { otherShops } = yield* listingsOf(subject);
  const others = all
    .filter(({ seller }) => seller && seller.id !== sellerId)
    .map((one) => ({ ...one, who: `${one.seller?.id} ${one.who}` }));
  return {
    now,
    before: {
      happened: others,
      fold: (some) =>
        fold(folding, some, known(days.before), Math.max(otherShops, 1)),
    },
  };
});
