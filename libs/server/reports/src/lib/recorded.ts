import { Effect } from 'effect';
import { CASE_TOPIC_OPTIONS, Case } from '@marketplace/entities/case/model';
import {
  CLAIM_KIND,
  CLAIM_REASON_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';
import { Listing } from '@marketplace/entities/listing/model';
import { Order, isSold } from '@marketplace/entities/order/model';
import { Payment } from '@marketplace/entities/payment/model';
import { Question } from '@marketplace/entities/question/model';
import { Review } from '@marketplace/entities/review/model';
import { User } from '@marketplace/entities/user/model';
import {
  MetricName,
  addDays,
  daysIn,
  toDay,
} from '@marketplace/core/reporting/util';
import { MarketData } from '@marketplace/server/open-market';
import { indexBy } from '@marketplace/toolkit/collections';
import { Folding, Happened } from './happened';
import { countryOf, isGuessed } from './report-parts';

interface Asked {
  readonly data: MarketData;
  /** Whether somebody comes back to one shop, or to the market. */
  readonly isOneShop: boolean;
  /** `2026-05-04` */
  readonly today: string;
}

export interface Recorded {
  readonly folding: Folding;
  /** The first day anybody counted. Records are there from the start. */
  readonly since?: string;
  readonly happened: (asked: Asked) => Effect.Effect<readonly Happened[]>;
}

const HOUR = 3_600_000;
/** Nobody but the seller and us has seen these. */
const NEVER_LISTED = ['draft', 'review', 'rejected'];

/** What people really did, whoever they did it with. */
const RECORDED: Readonly<Partial<Record<MetricName, Recorded>>> = {
  revenue: {
    folding: 'sum',
    happened: ({ data }) => Effect.map(sales(data), flat(linesOf)),
  },
  orders: { folding: 'sum', happened: ({ data }) => fromSales(data, () => 1) },
  // As many as came from ads when orders are split by where people came from.
  'ad-orders': {
    folding: 'sum',
    happened: ({ data }) =>
      Effect.map(sales(data), (orders) =>
        orders
          .filter(({ id }) => isGuessed('source', 'ads', id))
          .map((order) => orderOf(order)),
      ),
  },
  'average-order': {
    folding: 'average',
    happened: ({ data }) => fromSales(data, ({ subtotal }) => subtotal.amount),
  },
  checkouts: {
    folding: 'sum',
    happened: ({ data }) =>
      Effect.map(all<Order>(data, 'order'), each(orderOf)),
  },
  buyers: {
    folding: 'people',
    happened: ({ data }) => fromSales(data, () => 1),
  },
  'repeat-buyers': {
    folding: 'people',
    happened: ({ data, isOneShop }) =>
      Effect.map(sales(data), (orders) => {
        const seen = new Set<string>();
        return orders
          .toSorted((a, b) => a.placedAt.localeCompare(b.placedAt))
          .filter(({ buyerId, sellerId }) => {
            const who = isOneShop ? `${buyerId} ${sellerId}` : buyerId;
            const isBack = seen.has(who);
            seen.add(who);
            return isBack;
          })
          .map((order) => orderOf(order));
      }),
  },
  'active-sellers': {
    folding: 'people',
    happened: ({ data }) =>
      Effect.map(
        sales(data),
        each((order) => ({ ...orderOf(order), who: order.sellerId })),
      ),
  },
  refunds: {
    folding: 'sum',
    happened: Effect.fnUntraced(function* ({ data }) {
      const payments = (yield* all<Payment>(data, 'payment')).filter(
        ({ status }) => ['refunded', 'partly-refunded'].includes(status),
      );
      const orders = yield* ordersOf(data, payments);
      return payments.map((payment) => ({
        ...orders(payment.orderId),
        id: payment.id,
        day: dayOf(payment.settledAt ?? payment.createdAt),
        value: (payment.refunded ?? payment.amount).amount,
      }));
    }),
  },
  claims: {
    folding: 'sum',
    happened: ({ data }) =>
      Effect.map(
        claims(data),
        each(({ made }) => made),
      ),
  },
  'open-claims': {
    folding: 'level',
    happened: ({ data, today }) =>
      Effect.map(
        claims(data),
        flat(({ claim, made }) => {
          // When it was settled isn't written down, only when it had to be.
          const due = dayOf(claim.answerBy);
          const over = due < today ? due : today;
          const to = CLAIM_KIND.isOpen(claim) ? today : addDays(over, -1);
          return daysIn({ from: made.day, to }).map((day) => ({
            ...made,
            day,
          }));
        }),
      ),
  },
  questions: {
    folding: 'sum',
    happened: ({ data }) =>
      Effect.map(
        questions(data),
        each(({ asked }) => asked),
      ),
  },
  'answer-time': {
    folding: 'average',
    happened: ({ data }) =>
      Effect.map(
        questions(data),
        flat(({ question: { askedAt, answeredAt }, asked }) =>
          answeredAt
            ? [
                {
                  ...asked,
                  day: dayOf(answeredAt),
                  value: (Date.parse(answeredAt) - Date.parse(askedAt)) / HOUR,
                },
              ]
            : [],
        ),
      ),
  },
  rating: {
    folding: 'average',
    happened: ({ data }) =>
      Effect.map(
        all<Review>(data, 'review', { status: 'published' }),
        each((review) => ({
          id: review.id,
          day: dayOf(review.writtenAt),
          value: review.rating,
          seller: { id: review.sellerId, label: review.sellerName },
          listings: [{ id: review.listingId, label: review.listingName }],
        })),
      ),
  },
  'new-listings': {
    folding: 'sum',
    happened: ({ data }) => Effect.map(listed(data), each(listingOf)),
  },
  'sell-through': {
    folding: 'average',
    happened: ({ data }) =>
      Effect.map(
        listed(data),
        each((listing) => ({
          ...listingOf(listing),
          value: listing.status === 'sold' ? 100 : 0,
        })),
      ),
  },
  cases: {
    folding: 'sum',
    happened: ({ data }) =>
      Effect.map(
        all<Case>(data, 'case'),
        each(({ id, openedAt, openedById, topic }) => ({
          id,
          day: dayOf(openedAt),
          value: 1,
          who: openedById,
          parts: { topic: choiceIn(CASE_TOPIC_OPTIONS, topic) },
        })),
      ),
  },
  'sign-ups': {
    folding: 'sum',
    happened: ({ data }) =>
      Effect.map(
        all<User>(data, 'user'),
        each(({ id, joinedAt }) => ({
          id,
          day: dayOf(joinedAt),
          value: 1,
          who: id,
        })),
      ),
  },
};

/** Counted from records, but which of them it is about is only guessed. */
export const isGuess = (metric: string) => metric === 'ad-orders';

/** Nothing for what nobody writes down, such as who only looked. */
export const recordedAs = (metric: string): Recorded | undefined =>
  Object.hasOwn(RECORDED, metric) ? RECORDED[metric as MetricName] : undefined;

const all = <T>(
  data: MarketData,
  kind: string,
  filters: Readonly<Record<string, string>> = {},
) =>
  Effect.map(
    data.all(kind, { filters }),
    (items) => items as readonly unknown[] as readonly T[],
  );

const each =
  <T>(toOne: (one: T) => Happened) =>
  (all: readonly T[]) =>
    all.map((one) => toOne(one));

const flat =
  <T>(toMany: (one: T) => readonly Happened[]) =>
  (all: readonly T[]) =>
    all.flatMap((one) => toMany(one));

const sales = (data: MarketData) =>
  Effect.map(all<Order>(data, 'order'), (orders) => orders.filter(isSold));

const fromSales = (data: MarketData, valueOf: (order: Order) => number) =>
  Effect.map(
    sales(data),
    each((order) => ({ ...orderOf(order), value: valueOf(order) })),
  );

const listed = (data: MarketData) =>
  Effect.map(all<Listing>(data, 'listing'), (listings) =>
    listings.filter(({ status }) => !NEVER_LISTED.includes(status)),
  );

const orderOf = (order: Order): Happened => ({
  id: order.id,
  day: dayOf(order.placedAt),
  value: 1,
  who: order.buyerId,
  seller: { id: order.sellerId, label: order.sellerName },
  listings: order.lines.map(({ listingId, listingName }) => ({
    id: listingId,
    label: listingName,
  })),
  addressId: order.addressId,
});

/** Each line with its part of what the order cost, so listings can be told apart. */
function linesOf(order: Order): readonly Happened[] {
  const { lines, subtotal } = order;
  const priceOf = ({ price, quantity }: Order['lines'][number]) =>
    price.amount * quantity;
  const sum = lines.reduce((sum, line) => sum + priceOf(line), 0);
  return lines.map((line) => ({
    ...orderOf({ ...order, lines: [line] }),
    value: sum
      ? (subtotal.amount * priceOf(line)) / sum
      : subtotal.amount / lines.length,
  }));
}

const listingOf = (listing: Listing): Happened => ({
  id: listing.id,
  day: dayOf(listing.publishedAt),
  value: 1,
  seller: { id: listing.sellerId, label: listing.sellerName },
  listings: [{ id: listing.id, label: listing.title }],
  parts: {
    category: { id: listing.categoryId, label: listing.categoryName },
    ...(listing.location?.country
      ? { country: countryOf(listing.location.country) }
      : {}),
  },
});

/** Claims and payments only know the order. The seller is in there. */
const ordersOf = Effect.fnUntraced(function* (
  data: MarketData,
  items: readonly { readonly orderId?: string }[],
) {
  const ids = new Set(items.flatMap(({ orderId }) => orderId ?? []));
  const found = yield* data.find('order', [...ids]);
  const orders = indexBy(
    found as readonly unknown[] as readonly Order[],
    ({ id }) => id,
  );
  return (id: string | undefined): Partial<Happened> => {
    const order = orders.get(id ?? '');
    return order ? orderOf(order) : {};
  };
});

const claims = Effect.fnUntraced(function* (data: MarketData) {
  const found = yield* all<Claim>(data, 'claim');
  const orders = yield* ordersOf(data, found);
  return found.map((claim) => {
    const made: Happened = {
      ...orders(claim.orderId),
      id: claim.id,
      day: dayOf(claim.openedAt),
      value: 1,
      who: claim.openedById,
      parts: { reason: choiceIn(CLAIM_REASON_OPTIONS, claim.reason) },
    };
    return { claim, made };
  });
});

/** Whoever sells the listing is asked. */
const questions = Effect.fnUntraced(function* (data: MarketData) {
  const found = (yield* all<Question>(data, 'question')).filter(
    ({ status }) => status !== 'hidden',
  );
  const ids = new Set(found.map(({ listingId }) => listingId));
  const listings = indexBy(
    (yield* data.find('listing', [
      ...ids,
    ])) as readonly unknown[] as readonly Listing[],
    ({ id }) => id,
  );
  return found.map((question) => {
    const listing = listings.get(question.listingId);
    const asked: Happened = {
      ...(listing ? listingOf(listing) : {}),
      id: question.id,
      day: dayOf(question.askedAt),
      value: 1,
      who: question.askedById,
      // The rest is about the listing, and not about who asks.
      parts: {},
    };
    return { question, asked };
  });
});

const choiceIn = (
  options: readonly { readonly value: string; readonly label: string }[],
  value: string,
) => ({
  id: value,
  label: options.find((one) => one.value === value)?.label ?? value,
});

const dayOf = (time: string) => toDay(new Date(time));
