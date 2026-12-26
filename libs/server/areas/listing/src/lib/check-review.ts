import { Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Review } from '@marketplace/entities/review/model';
import { Conflict, Forbidden, Invalid } from '@marketplace/server/http';
import type { AreaMarket, MarketWish } from '@marketplace/server/plugins';
import { rateListing } from './follow-ratings';

/** It was with them, so they know what they write about. */
const HAD_IT = 'delivered,returned';
/** What others read. Whoever changes one of these says something else. */
const SAID: readonly string[] = ['rating', 'title', 'text', 'pictures'];

/**
 * One review for each person and listing. Whoever bought it here is read at
 * once, and somebody looks at the others first.
 */
export const checkReview = Effect.fn('checkReview')(function* (
  { before, changes, by }: MarketWish,
  market: AreaMarket,
) {
  const was = before as unknown as Review | undefined;
  if (!changes) {
    // Nobody hears about it once it is gone.
    if (was) yield* rateListing(market, was.listingId, was.id);
    return undefined;
  }
  const { rating } = changes as Partial<Review>;
  if ((rating !== undefined || !was) && !isRating(rating)) {
    return yield* new Invalid({ message: 'Give it one to five stars' });
  }
  if (was) {
    return was.authorId === by.user?.id && saysMore(changes) && isReadFirst(was)
      ? { ...changes, status: 'pending' }
      : undefined;
  }

  const { listingId, authorId } = changes as Partial<Review>;
  const [listing] = listingId
    ? yield* market.data.find('listing', [listingId])
    : [];
  if (!listingId || !listing) {
    return yield* new Invalid({ message: 'Say what it is about' });
  }
  const { sellerId } = listing as unknown as Listing;
  if (sellerId === by.sellerId) {
    return yield* new Forbidden({ message: 'You sell this yourself' });
  }
  const own = yield* market.data.all('review', {
    filters: { listingId, authorId: `${authorId}` },
  });
  if (own.length) {
    return yield* new Conflict({ message: 'You have reviewed this already' });
  }
  const verified = yield* hasHad(market, `${authorId}`, listingId);
  return {
    ...changes,
    sellerId,
    verified,
    status: verified ? 'published' : 'pending',
  };
});

const isRating = (value: unknown): boolean =>
  typeof value === 'number' &&
  Number.isInteger(value) &&
  value >= 1 &&
  value <= 5;

const saysMore = (changes: object): boolean =>
  Object.keys(changes).some((name) => SAID.includes(name));

/** Staff took it away or read it before, so they read it again. */
const isReadFirst = ({ verified, status }: Review): boolean =>
  status === 'rejected' || (status === 'published' && !verified);

const hasHad = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  buyerId: string,
  listingId: string,
) {
  const orders = (yield* data.all('order', {
    filters: { buyerId },
  })) as unknown as readonly Order[];
  return orders.some(
    ({ status, lines }) =>
      HAD_IT.includes(status) &&
      lines.some((line) => line.listingId === listingId),
  );
});
