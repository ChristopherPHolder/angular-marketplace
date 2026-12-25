import { Effect } from 'effect';
import { wordsOfBlocks, countWords } from '@marketplace/core/editor/util';
import type { Article } from '@marketplace/entities/article/model';
import type { Bid } from '@marketplace/entities/bid/model';
import { Guide, GUIDE_KIND } from '@marketplace/entities/guide/model';
import { Offer, amountOnTheTable } from '@marketplace/entities/offer/model';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { Payment, PAYMENT_KIND } from '@marketplace/entities/payment/model';
import { Item } from '@marketplace/server/http';
import { EntityChange, EntityChanges } from '@marketplace/server/open-market';

const WORDS_A_MINUTE = 200;
const AT_ONCE = { concurrency: 'unbounded' } as const;

/**
 * What happens by itself once an order, parcel or article moves on: money goes
 * back, fewer are left, a lot costs what was bid last, a label waits for the seller, a guide says what its article says. In a real market
 * the systems behind us do most of this, and this file goes away.
 *
 * @returns what changed because of it, so people hear about that as well
 */
export const followUp = Effect.fn('followUp')(function* (change: EntityChange) {
  const { kind, item, before } = change;
  // Every word counts here, not only the status.
  if (kind === 'article') return yield* afterArticle(change);
  if (kind === 'bid' && !before) return yield* afterBid(change);
  if (kind === 'order' && !before) return yield* afterSale(change);
  if (item['status'] === before?.['status']) return NOTHING;
  if (kind === 'order') return yield* afterOrder(change);
  if (kind === 'shipment') return yield* afterShipment(change);
  return NOTHING;
});

/** Nobody did it: a parcel arrived, or money went back by itself. */
export const followUpAndTell = Effect.fnUntraced(function* (
  change: EntityChange,
) {
  const { announce } = yield* EntityChanges;
  for (const next of yield* followUp(change)) {
    const { market, kind, item, before } = next;
    yield* before
      ? market.history.changed({ kind, item }, before)
      : market.history.created({ kind, item });
    yield* announce(next);
  }
});

const NOTHING: readonly EntityChange[] = [];

/** The listing says what it stands at, for every list and page that shows it. */
const afterBid = Effect.fnUntraced(function* (change: EntityChange) {
  const { data } = change.market;
  const bid = change.item as Item & Bid;
  const [before] = yield* data.find('listing', [bid.listingId]);
  const { amount = 0 } = (before?.['price'] ?? {}) as Partial<Bid['amount']>;
  if (!before || bid.amount.amount < amount) return NOTHING;
  const { length } = yield* data.all('bid', {
    filters: { listingId: before.id },
  });
  const item = yield* data.change('listing', before.id, {
    price: bid.amount,
    bids: Math.max(Number(before['bids'] ?? 0) + 1, length),
  });
  return [{ ...change, kind: 'listing', item, before }];
});

/**
 * Fewer are left. The last one stays: one can also mean that nobody counts
 * them, such as the seats of a course.
 */
const afterSale = Effect.fnUntraced(function* (change: EntityChange) {
  const { data } = change.market;
  const { lines = [] } = change.item as Item & Partial<Order>;
  const changes: EntityChange[] = [];
  for (const { listingId, quantity } of lines) {
    const [before] = yield* data.find('listing', [listingId]);
    const left = Number(before?.['quantity'] ?? 0);
    if (!before || left <= 1) continue;
    const item = yield* data.change('listing', listingId, {
      quantity: Math.max(1, left - quantity),
    });
    changes.push({ ...change, kind: 'listing', item, before });
  }
  return [...changes, ...(yield* payOffers(change))];
});

/** Whoever pays what both agreed on, doesn't have to do it again. */
const payOffers = Effect.fnUntraced(function* (change: EntityChange) {
  const { data } = change.market;
  const { buyerId, lines = [] } = change.item as Item & Partial<Order>;
  const found = yield* Effect.forEach(
    lines,
    ({ listingId, price }) => {
      const filters = {
        listingId,
        buyerId: String(buyerId),
        status: 'accepted',
      };
      return Effect.map(data.all('offer', { filters }), (offers) =>
        offers.filter(
          (offer) =>
            amountOnTheTable(offer as Item & Offer).amount === price?.amount,
        ),
      );
    },
    AT_ONCE,
  );
  const paid = yield* Effect.forEach(
    found.flat(),
    (offer) => move(change, 'offer', offer, 'paid'),
    AT_ONCE,
  );
  const isAgreed = found.length > 0 && found.every(({ length }) => length > 0);
  return isAgreed
    ? [...paid, yield* move(change, 'order', change.item, 'paid')]
    : paid;
});

const afterOrder = (change: EntityChange) => {
  const { status } = change.item;
  if (status === 'cancelled' || status === 'returned') return payBack(change);
  if (status === 'preparing') return makeLabel(change);
  return Effect.succeed(NOTHING);
};

/** What was paid goes back. What wasn't is no longer asked for. */
const payBack = Effect.fnUntraced(function* (change: EntityChange) {
  const { data } = change.market;
  const payments = yield* data.all('payment', {
    filters: { orderId: change.item.id },
  });
  return yield* Effect.all(
    payments.flatMap((payment) => {
      const paid = payment as Item & Payment;
      const next = (['refunded', 'cancelled'] as const).find(
        (status) =>
          paid.status !== status && PAYMENT_KIND.canBecome(paid, status),
      );
      return next ? [move(change, 'payment', payment, next)] : [];
    }),
    AT_ONCE,
  );
});

/** A parcel to pack, for what somebody has to send. */
const makeLabel = Effect.fnUntraced(function* (change: EntityChange) {
  const { data } = change.market;
  const order = change.item as Item & Order;
  if (!['parcel', 'freight'].includes(order.deliveryMode)) return NOTHING;
  const known = yield* data.all('shipment', { filters: { orderId: order.id } });
  if (known.length) return NOTHING;
  const seller = yield* data.findOne('seller', order.sellerId);
  const item = yield* data.create('shipment', {
    trackingNumber: `HH${order.number.replace(/\D/g, '')}`,
    orderId: order.id,
    carrier: order.deliveryMode === 'freight' ? 'Heavy Haul' : 'Pellworth Post',
    direction: 'outbound',
    fromAddressId: seller['addressId'] ?? order.addressId,
    toAddressId: order.addressId,
    weight: 1,
    parcels: 1,
    events: [],
  });
  return [{ ...change, kind: 'shipment', item, before: undefined }];
});

/** An order goes the way of its parcel. */
const afterShipment = Effect.fnUntraced(function* (change: EntityChange) {
  const { status, orderId, direction } = change.item;
  const isBack = direction === 'return';
  const next =
    status === 'sent' && !isBack
      ? 'shipped'
      : status === 'delivered'
        ? isBack
          ? 'returned'
          : 'delivered'
        : undefined;
  if (!next) return NOTHING;
  const order = yield* change.market.data.findOne('order', String(orderId));
  const canMove =
    order['status'] !== next &&
    ORDER_KIND.canBecome(order as Item & Order, next);
  return canMove ? [yield* move(change, 'order', order, next)] : NOTHING;
});

/** Visitors read guides. What an editor publishes has to arrive there. */
const afterArticle = Effect.fnUntraced(function* (change: EntityChange) {
  const article = change.item as Item & Article;
  const { data } = change.market;
  if (article.kind !== 'guide') return NOTHING;
  if (!article.guideId) {
    if (article.status !== 'published') return NOTHING;
    const made = yield* data.create('guide', {
      ...guideOf(article),
      kind: 'article',
      status: 'published',
    });
    // Tells the article where its guide is, which nobody has to hear about.
    yield* data.change('article', article.id, { guideId: made.id });
    return [{ ...change, kind: 'guide', item: made, before: undefined }];
  }
  const [guide] = yield* data.find('guide', [article.guideId]);
  if (!guide) return NOTHING;
  const status = article.status === 'published' ? 'published' : 'archived';
  const words = guideOf(article);
  const isSame =
    guide['status'] === status &&
    Object.entries(words).every(
      ([name, value]) => JSON.stringify(guide[name]) === JSON.stringify(value),
    );
  if (isSame || !GUIDE_KIND.canBecome(guide as Item & Guide, status)) {
    return NOTHING;
  }
  const item = yield* data.change('guide', guide.id, { ...words, status });
  return [{ ...change, kind: 'guide', item, before: guide }];
});

function guideOf(article: Article): Partial<Guide> {
  const { title, summary, topic, picture, body, authorName } = article;
  const words = countWords(wordsOfBlocks(body));
  return {
    title,
    summary,
    topic,
    body,
    authorName,
    sections: [],
    minutes: Math.max(1, Math.round(words / WORDS_A_MINUTE)),
    ...(picture && { cover: picture }),
  };
}

const move = (
  change: EntityChange,
  kind: string,
  before: Item,
  status: string,
) =>
  Effect.map(
    change.market.data.change(kind, before.id, { status }),
    (item): EntityChange => ({ ...change, kind, item, before }),
  );
