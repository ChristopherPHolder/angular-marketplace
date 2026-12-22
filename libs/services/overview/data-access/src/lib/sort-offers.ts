import { Quote } from '@marketplace/entities/quote/model';
import { daysBetween, toDay } from '@marketplace/toolkit/dates';

/** Offers by what they need from the person they are for. */
export interface SortedOffers {
  /** Somebody has to say yes or no. The one that runs out first comes first. */
  readonly toAnswer: readonly Quote[];
  /** Asked for, and nobody answered yet. */
  readonly asked: readonly Quote[];
  /** Agreed. The latest first. */
  readonly agreed: readonly Quote[];
  /** Said no to, or too late. */
  readonly over: readonly Quote[];
}

/** An offer nobody answered in time is over, also when nobody wrote that down yet. */
export function sortOffers(offers: readonly Quote[], now: Date): SortedOffers {
  const isLate = (offer: Quote) => daysLeft(offer, now) < 0;
  const newest = offers.toSorted((one, other) =>
    other.createdAt.localeCompare(one.createdAt),
  );
  return {
    toAnswer: newest
      .filter((offer) => offer.status === 'offered' && !isLate(offer))
      .sort((one, other) => one.validUntil.localeCompare(other.validUntil)),
    asked: newest.filter(({ status }) => status === 'requested'),
    agreed: newest.filter(({ status }) => status === 'accepted'),
    over: newest.filter(
      (offer) =>
        offer.status === 'declined' ||
        offer.status === 'expired' ||
        (offer.status === 'offered' && isLate(offer)),
    ),
  };
}

/** 0 on the last day, and negative afterwards. */
export function daysLeft({ validUntil }: Quote, now: Date): number {
  return daysBetween(toDay(now), validUntil.slice(0, 10));
}
