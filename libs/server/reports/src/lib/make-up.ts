import { Effect } from 'effect';
import { BreakdownPart } from '@marketplace/core/reporting/util';
import { onDay, partOf, together } from './made-up-metric';
import { Folded } from './happened';
import { madeUpNumber } from './made-up-number';
import { partsBy, shareOf } from './report-parts';
import { Compared, Subject, daysOf, listingsOf } from './subject';

/** With so many listings, as many people come by as `onDay` says. */
const USUAL_LISTINGS = 300;

/**
 * A number nobody keeps records of, such as how many people looked. It is made
 * up, but always the same, and a shop with more listings gets more of it.
 * @param share how much of the whole it is about
 */
export const makeUp = Effect.fnUntraced(function* (
  subject: Subject,
  share?: number,
) {
  const { metric, market, audience, against } = subject;
  const { days } = yield* daysOf(subject);
  const { own, others, otherShops } = yield* listingsOf(subject);
  const on = (
    days: readonly (string | null)[],
    whose: string,
    listings: number,
  ): Folded => {
    const about = `${market.name} ${whose}`;
    const size = listings / USUAL_LISTINGS;
    const values = days.map((day) =>
      day === null ? null : onDay(metric, about, day, { size, share }),
    );
    return { days: values, value: together(metric, values) };
  };
  const whose = audience.sellerId ?? 'everybody';
  const madeUp: Compared<Folded> = {
    now: on(days.now, whose, own),
    before:
      against === 'similar'
        ? on(days.before, 'similar', others / Math.max(otherShops, 1))
        : on(days.before, whose, own),
  };
  return madeUp;
});

/** The parts of a made up number, together as large as the whole. */
export const makeUpParts = Effect.fnUntraced(function* (
  subject: Subject,
  { now, before }: Compared<Folded>,
  by: string,
) {
  const { metric, market, audience, only } = subject;
  const parts = yield* partsBy(by, subject);
  const shares = parts.map((_, index) => shareOf(index, parts.length));
  const about = [metric, market.name, audience.sellerId, only?.id].join(' ');
  // Some grew and some didn't, but together they are what the whole was.
  const moved = parts.map(
    ({ label }, index) =>
      shares[index] * madeUpNumber(`${about} ${label}`, 0.8, 1.2),
  );
  const all = moved.reduce((sum, one) => sum + one, 0);
  return parts.map(
    ({ id, label }, index): Required<BreakdownPart> => ({
      id,
      label,
      value: partOf(metric, now.value, shares[index]),
      before: partOf(metric, before.value, moved[index] / all),
    }),
  );
});
