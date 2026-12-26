import {
  Promotion,
  PROMOTION_KIND,
} from '@marketplace/entities/promotion/model';
import {
  Day,
  DayRange,
  addDays,
  daysBetween,
  rangesOverlap,
  toDay,
} from '@marketplace/toolkit/dates';

/** Where one is on a strip of days, in percent of its width. */
export interface PlacedPromotion {
  readonly promotion: Promotion;
  readonly start: number;
  readonly width: number;
  /** It began earlier than the strip does, or goes on after it. */
  readonly isCut: { readonly start: boolean; readonly end: boolean };
}

export function daysOf({
  startsAt,
  endsAt,
}: Pick<Promotion, 'startsAt' | 'endsAt'>): DayRange {
  return { from: toDay(new Date(startsAt)), to: toDay(new Date(endsAt)) };
}

/** Those that aren't over, as bars on the days from `first` on. The first to start is on top. */
export function placeOnDays(
  promotions: readonly Promotion[],
  first: Day,
  count: number,
): readonly PlacedPromotion[] {
  const strip = { from: first, to: addDays(first, count - 1) };
  return promotions
    .filter(PROMOTION_KIND.isOpen)
    .map((promotion) => ({ promotion, days: daysOf(promotion) }))
    .filter(({ days }) => rangesOverlap(days, strip))
    .sort((one, other) => (one.days.from < other.days.from ? -1 : 1))
    .map(({ promotion, days }) => {
      const from = days.from < strip.from ? strip.from : days.from;
      const to = days.to > strip.to ? strip.to : days.to;
      return {
        promotion,
        start: (daysBetween(strip.from, from) / count) * 100,
        width: ((daysBetween(from, to) + 1) / count) * 100,
        isCut: { start: days.from < strip.from, end: days.to > strip.to },
      };
    });
}

/** Others that run, or will, on some of these days. */
export function runningOn(
  days: DayRange,
  promotions: readonly Promotion[],
  exceptId?: string,
): readonly Promotion[] {
  return promotions.filter(
    (promotion) =>
      promotion.id !== exceptId &&
      promotion.status !== 'draft' &&
      PROMOTION_KIND.isOpen(promotion) &&
      rangesOverlap(days, daysOf(promotion)),
  );
}
