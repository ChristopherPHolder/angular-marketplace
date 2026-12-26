import { Effect } from 'effect';
import { NewNotification } from '@marketplace/core/notifications/util';
import {
  Item,
  MarketData,
  OpenMarket,
  EntityChange,
} from '@marketplace/server/open-market';
import { keepFor } from './keep-for-people';
import { LiveHub } from './live-hub';
import { writeTo } from './write-to-people';

interface Told
  extends Pick<NewNotification, 'topic' | 'text' | 'tone' | 'values'> {
  /** A button. `about` is what the action calls the id of the thing. */
  readonly action?: {
    readonly label: string;
    readonly name: string;
    readonly about: string;
  };
  /** The page where it goes on. */
  readonly where?: (item: Item) => string;
}

/** The page of the thing itself, such as of the offer. */
const at =
  (page: string) =>
  ({ id }: Item) =>
    `${page}/${id}`;
const atListing = ({ listingId }: Item) => `listing/details/${listingId}`;
const atQuestions = ({ listingId }: Item) =>
  `listing/questions?listingId=${listingId}`;

/** The seller hears about these when somebody makes one. */
const NEW: Readonly<Record<string, Told>> = {
  offer: {
    topic: 'offer.received',
    text: 'You received an offer',
    where: at('selling/offers-received/answer-an-offer'),
  },
  order: {
    topic: 'order.placed',
    text: 'You sold something',
    tone: 'success',
    where: at('selling/sales/sale'),
  },
  review: {
    topic: 'review.posted',
    text: 'Somebody wrote a review',
    where: () => 'selling/reputation/reviews-received',
  },
  question: {
    topic: 'question.asked',
    text: 'Somebody has a question',
    where: atQuestions,
  },
  booking: {
    topic: 'booking.requested',
    text: 'Somebody wants to come by',
    where: at('product/bookings/booking'),
  },
  claim: {
    topic: 'claim.opened',
    text: 'A buyer reported a problem',
    tone: 'warning',
    where: at('selling/returns-received/return-decision'),
  },
};

/** For these reasons a claim is about sending something back. */
const RETURNS = ['changed-mind', 'damaged', 'not-as-described'];
const RETURN: Told = {
  topic: 'return.requested',
  text: 'A buyer wants to send something back',
  where: at('selling/returns-received/return-decision'),
};

/** And whoever made it hears what became of it, by its new status. */
const NEXT: Readonly<Record<string, Readonly<Record<string, Told>>>> = {
  offer: {
    accepted: {
      topic: 'offer.accepted',
      text: 'Your offer was accepted. Pay within two days to keep it.',
      tone: 'success',
      action: { label: 'Pay now', name: 'checkout.start', about: 'offerId' },
    },
    countered: {
      topic: 'offer.countered',
      text: 'You got a counter-offer',
    },
    declined: { topic: 'offer.declined', text: 'Your offer was declined' },
  },
  order: {
    shipped: { topic: 'order.shipped', text: 'Your order is on its way' },
    ready: { topic: 'order.ready', text: 'Your order is ready for pickup' },
    cancelled: {
      topic: 'order.cancelled',
      text: 'An order was cancelled',
      tone: 'warning',
    },
  },
  payment: {
    refunded: {
      topic: 'refund.sent',
      text: 'Your money is on its way back',
      tone: 'success',
    },
    'partly-refunded': {
      topic: 'refund.sent',
      text: 'Part of your money is on its way back',
      tone: 'success',
    },
  },
  claim: {
    decided: {
      topic: 'claim.resolved',
      text: 'There is an answer to your claim',
      tone: 'success',
    },
    'waiting-for-buyer': {
      topic: 'claim.answered',
      text: 'The seller has a question for you',
    },
  },
  question: {
    answered: {
      topic: 'question.answered',
      text: 'Your question was answered',
    },
  },
  booking: {
    confirmed: {
      topic: 'booking.confirmed',
      text: 'Your appointment is confirmed',
      tone: 'success',
    },
    declined: {
      topic: 'booking.declined',
      text: 'Your appointment was declined',
      tone: 'warning',
    },
  },
};

/** Who made it, and where they look at it. */
const MAKERS: Readonly<
  Record<string, { readonly who: string } & Pick<Told, 'where'>>
> = {
  offer: { who: 'buyerId', where: at('purchase/offers/offer') },
  order: { who: 'buyerId', where: at('orders/history/order') },
  payment: { who: 'payerId', where: () => 'orders/refunds' },
  claim: { who: 'openedById', where: at('orders/claims/claim') },
  question: { who: 'askedById', where: atQuestions },
  booking: { who: 'guestId', where: at('product/bookings/booking') },
};

/** Tells the other side about a change: at once, or by email if they aren't here. */
export const tellPeople = Effect.fn('tellPeople')(function* ({
  market,
  kind,
  item,
  before,
  visitor,
}: EntityChange) {
  const { data } = market;
  // Nobody needs to hear what they did themselves. A guest has no id: they hear
  // by email, from whoever answers.
  const tell = (personId: unknown, told: Told) =>
    typeof personId === 'string' && personId && personId !== visitor.user?.id
      ? tellPerson(personId, messageAbout(item, told), market)
      : Effect.void;

  if (kind === 'conversation') {
    const said = newMessage(item, before);
    // Read, archived or blocked: nothing to hear.
    if (!said) return;
    const told: Told = {
      topic: 'message.received',
      text: '{name}: {text}',
      values: { name: String(said['authorName']), text: shorten(said['text']) },
      action: { label: 'Reply', name: 'message.open', about: 'conversationId' },
    };
    yield* Effect.all(
      [tell(item['startedById'], told), tell(item['withId'], told)],
      { concurrency: 'unbounded' },
    );
    return;
  }
  if (kind === 'bid' && !before) {
    yield* tell(yield* previousBidder(data, item), {
      topic: 'auction.outbid',
      text: 'Somebody bid more than you for {what}',
      values: { what: String(item['listingName']) },
      tone: 'warning',
      where: atListing,
    });
    return;
  }
  if (!before) {
    const isReturn =
      kind === 'claim' && RETURNS.includes(String(item['reason']));
    const told = isReturn ? RETURN : NEW[kind];
    if (told) yield* tell(yield* sellerBehind(data, item), told);
    return;
  }
  if (before['status'] === item['status']) return;
  const told = NEXT[kind]?.[String(item['status'])];
  const maker = MAKERS[kind];
  if (!told || !maker) return;
  yield* tell(item[maker.who], { ...told, where: maker.where });
  if (item['status'] === 'cancelled') {
    const { where } = NEW[kind];
    yield* tell(yield* sellerBehind(data, item), { ...told, where });
  }
});

const messageAbout = (
  item: Item,
  { action, where, ...said }: Told,
): NewNotification => ({
  ...said,
  about: item.id,
  // Otherwise the text itself says it.
  ...(!said.values && { detail: nameIn(item) }),
  ...(where && { link: where(item) }),
  ...(action && {
    action: {
      label: action.label,
      name: action.name,
      params: { [action.about]: item.id },
    },
  }),
});

/** What people know it by. */
const nameIn = (item: Item): string | undefined =>
  [item['listingName'], item['orderName'], item['number']].find(
    (name) => typeof name === 'string' && name !== '',
  ) as string | undefined;

const LONGEST = 90;

function newMessage(item: Item, before?: Item): Item | undefined {
  const [now, then] = [item, before].map((one) =>
    Array.isArray(one?.['messages']) ? (one['messages'] as Item[]) : [],
  );
  return now.length > then.length ? now.at(-1) : undefined;
}

function shorten(text: unknown): string {
  const all = String(text);
  return all.length > LONGEST ? `${all.slice(0, LONGEST - 1).trimEnd()}…` : all;
}

/** Who has to do something, by where a sale stands. Otherwise it is the seller. */
const BUYERS_TURN: readonly unknown[] = ['placed', 'ready'];

/** A sale stands still, and somebody has to do something about it. */
export const remindAboutSale = Effect.fn('remindAboutSale')(
  function* (market: OpenMarket, order: Item) {
    const isBuyers = BUYERS_TURN.includes(order['status']);
    const personId = isBuyers
      ? order['buyerId']
      : yield* sellerBehind(market.data, order);
    if (typeof personId !== 'string') return;
    const message: NewNotification = {
      topic: 'order.placed',
      text: isBuyers
        ? 'Order {number} is waiting for you'
        : 'Order {number} is waiting for you to go on',
      values: { number: String(order['number']) },
      tone: 'warning',
      link: at(isBuyers ? 'orders/history/order' : 'selling/sales/sale')(order),
    };
    yield* tellPerson(personId, message, market);
  },
  Effect.catchCause((cause) =>
    Effect.logError('Reminding somebody about a sale', cause),
  ),
);

/**
 * It is in their inbox, and they hear it at once, or by email if they aren't
 * here. Nothing else fails when that does.
 */
export const tellPerson = Effect.fn('tellPerson')(
  function* (personId: string, message: NewNotification, market: OpenMarket) {
    const hub = yield* LiveHub;
    yield* keepFor(personId, message, market);
    if (yield* hub.countFor(personId, market.name)) {
      yield* hub.notify(personId, market.name, message);
    } else {
      yield* writeTo(personId, message, market);
    }
  },
  Effect.catchCause((cause) => Effect.logError('Telling somebody', cause)),
);

/** The person who sells what this is about. */
export const sellerBehind = Effect.fnUntraced(function* (
  data: MarketData,
  about: Item,
) {
  const item =
    typeof about['orderId'] === 'string'
      ? yield* data.findOne('order', about['orderId'])
      : about;
  const listingId = item['listingId'];
  const listings =
    item['sellerId'] || typeof listingId !== 'string'
      ? []
      : yield* data.find('listing', [listingId]);
  const sellerId = item['sellerId'] ?? listings[0]?.['sellerId'];
  if (typeof sellerId !== 'string') return undefined;
  const [seller] = yield* data.find('seller', [sellerId]);
  return seller?.['userId'];
});

const previousBidder = Effect.fnUntraced(function* (
  data: MarketData,
  bid: Item,
) {
  const listingId = String(bid['listingId']);
  const bids = yield* data.all('bid', {
    filters: { listingId },
    sort: '-amount',
  });
  return bids.find(({ id }) => id !== bid.id)?.['bidderId'];
});
