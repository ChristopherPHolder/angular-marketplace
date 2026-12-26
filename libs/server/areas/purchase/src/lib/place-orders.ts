import { Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { paymentsFor } from '@marketplace/core/selling/util';
import type { Address } from '@marketplace/entities/address/model';
import type { Bid } from '@marketplace/entities/bid/model';
import {
  type Listing,
  deliveryCosts,
  isSentTo,
} from '@marketplace/entities/listing/model';
import { Offer, amountOnTheTable } from '@marketplace/entities/offer/model';
import type {
  Order,
  OrderDraft,
  OrderLine,
} from '@marketplace/entities/order/model';
import {
  BagItem,
  BagLine,
  bagItems,
  itemProblem,
  lineId,
} from '@marketplace/purchase/bag/util';
import {
  CheckoutAddress,
  CheckoutAnswers,
  CheckoutWish,
  GuestWish,
  isPaidAtOnce,
  labelOf,
  sellsToGuests,
} from '@marketplace/purchase/checkout/util';
import { Conflict, Invalid, NotSignedIn } from '@marketplace/server/http';
import { AreaMarket, MarketItem } from '@marketplace/server/plugins';
import type { SignedIn, Visitor } from '@marketplace/server/session';
import { groupBy } from '@marketplace/toolkit/collections';

/** What goes to one seller. */
interface Purchase {
  readonly sellerId: string;
  readonly lines: readonly OrderLine[];
  /** What the lines are about, for what it costs to send them. */
  readonly listings: readonly Listing[];
  /** Nobody else has a say about this price any more. */
  readonly isAgreed: boolean;
}

/** With an account or as a guest, but always somebody the market knows. */
export type Buyer = Visitor & Required<Pick<Visitor, 'user'>>;

/**
 * Makes an order for each seller, and pays it. What it costs is worked out here,
 * from what the market knows right now. Nothing is made before all of it is
 * checked, so nobody pays for half a bag.
 */
export const placeOrders = Effect.fn('placeOrders')(function* (
  market: AreaMarket,
  buyer: SignedIn,
  wish: CheckoutWish,
) {
  yield* checkWay(wish, yield* market.configuration, { isGuest: false });
  const agreed = agreedIn(wish);
  const purchases = agreed
    ? [yield* findAgreed(market, buyer, agreed)]
    : yield* findBag(market, wish.lines ?? [], wish);
  if (purchases.some(({ sellerId }) => sellerId === buyer.sellerId)) {
    return yield* new Conflict({ message: 'You can’t buy from yourself' });
  }
  yield* checkSent(purchases, wish);
  const orders = yield* orderAll(market, buyer, purchases, wish);
  // What they agreed on is done, and can't be bought a second time.
  if (agreed) {
    yield* market.data.change(
      agreed.kind,
      agreed.id,
      { status: 'paid' },
      buyer,
    );
  }
  return orders;
});

/**
 * The same for somebody without an account. They become a person the market
 * knows only once there is something to sell to them.
 */
export const placeGuestOrders = Effect.fn('placeGuestOrders')(function* (
  market: AreaMarket,
  { guest, lines, ...wish }: GuestWish,
) {
  const configuration = yield* market.configuration;
  if (!sellsToGuests(configuration.selling?.checkout)) {
    return yield* new NotSignedIn({ message: 'Sign in first' });
  }
  yield* checkWay(wish, configuration, { isGuest: true });
  const purchases = yield* findBag(market, lines, wish);
  yield* checkSent(purchases, wish);
  const person = yield* market.data.create(
    'user',
    {
      ...guest,
      status: 'guest',
      role: 'member',
      language: configuration.language,
    },
    {},
  );
  const user = { id: person.id, name: guest.name, permissions: [] };
  return {
    guestId: person.id,
    orders: yield* orderAll(market, { user }, purchases, wish),
  };
});

/** One for each seller, once all of it can be sold. */
const orderAll = Effect.fnUntraced(function* (
  market: AreaMarket,
  buyer: Buyer,
  purchases: readonly Purchase[],
  wish: CheckoutAnswers,
) {
  const { data } = market;
  const { id: buyerId } = buyer.user;
  const drafts = yield* Effect.forEach(
    purchases,
    Effect.fnUntraced(function* ({ sellerId, lines, listings, isAgreed }) {
      const draft = {
        buyerId,
        sellerId,
        lines,
        deliveryMode: wish.deliveryMode,
        ...(wish.note && { note: wish.note }),
      };
      const asked = isAgreed ? draft : yield* data.ask('order', draft, buyer);
      // Others may have changed the prices, so only now it is known what it is worth.
      const { lines: sold } = asked as unknown as typeof draft;
      const sent = sold.flatMap(({ listingId, quantity, price }) => {
        const listing = listings.find(({ id }) => id === listingId);
        return listing ? [{ listing: { ...listing, price }, quantity }] : [];
      });
      return { ...asked, delivery: deliveryCosts(sent, wayOf(wish))?.price };
    }),
  );
  const addressId = yield* findAddress(market, buyer, wish.address);
  return yield* Effect.forEach(drafts, (draft) =>
    order(market, buyer, { ...draft, addressId } as OrderDraft, wish),
  );
});

const wayOf = ({ deliveryMode: mode, address }: CheckoutAnswers) => ({
  mode,
  country: address?.country,
});

const checkSent = Effect.fnUntraced(function* (
  purchases: readonly Purchase[],
  wish: CheckoutAnswers,
) {
  const all = purchases.flatMap(({ listings }) => listings);
  if (!all.every((listing) => isSentTo(listing, wayOf(wish)))) {
    return yield* new Conflict({
      message: 'Something in it isn’t sent to this country',
    });
  }
});

/** What the page of this market wouldn't have offered. */
const checkWay = Effect.fnUntraced(function* (
  { method, deliveryMode, address }: CheckoutAnswers,
  { selling }: MarketConfiguration,
  buyer: { readonly isGuest: boolean },
) {
  const ways = paymentsFor(selling?.checkout ?? {}, buyer);
  if (!ways.some(({ value }) => value === labelOf(method))) {
    return yield* new Invalid({ message: 'This market has no such payment' });
  }
  if (['parcel', 'freight'].includes(deliveryMode) && !address) {
    return yield* new Invalid({ message: 'Say where it should go' });
  }
});

const findBag = Effect.fnUntraced(function* (
  market: AreaMarket,
  asked: readonly BagLine[],
  wish: CheckoutAnswers,
) {
  const lines = together(asked);
  const listings = (yield* market.data.find('listing', [
    ...new Set(lines.map(({ listingId }) => listingId)),
  ])) as unknown as readonly Listing[];
  const configuration = yield* market.configuration;
  const items = bagItems(lines, listings, { wish: wayOf(wish) });
  const isWrong =
    !items.length ||
    items.length < lines.length ||
    items.some((item) => itemProblem(item, configuration));
  if (isWrong) {
    return yield* new Conflict({
      message:
        'Something in your bag is sold out, or there are fewer left than you want.',
    });
  }
  const bySeller = groupBy(items, ({ listing }) => listing.sellerId);
  return [...bySeller].map(
    ([sellerId, items]): Purchase => ({
      sellerId,
      lines: items.map(toLine),
      listings: items.map(({ listing }) => listing),
      isAgreed: false,
    }),
  );
});

/** Where a price was agreed on: an offer the seller took, or a bid that won. */
interface Agreed {
  readonly kind: 'offer' | 'bid';
  readonly id: string;
}

function agreedIn({ offerId, bidId }: CheckoutWish): Agreed | undefined {
  if (offerId) return { kind: 'offer', id: offerId };
  return bidId ? { kind: 'bid', id: bidId } : undefined;
}

/** Who may have it for how much. Nothing while it isn't theirs, or once it is paid. */
function rightTo(kind: Agreed['kind'], item: MarketItem | undefined) {
  if (kind === 'offer') {
    const offer = item as unknown as Offer | undefined;
    if (offer?.status !== 'accepted') return undefined;
    const { listingId, buyerId } = offer;
    return { listingId, buyerId, price: amountOnTheTable(offer) };
  }
  const bid = item as unknown as Bid | undefined;
  if (bid?.status !== 'won') return undefined;
  const { listingId, bidderId: buyerId, amount: price } = bid;
  return { listingId, buyerId, price };
}

const findAgreed = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  { user }: SignedIn,
  { kind, id }: Agreed,
) {
  const [item] = yield* data.find(kind, [id]);
  const right = rightTo(kind, item);
  const [listing] = right
    ? ((yield* data.find('listing', [
        right.listingId,
      ])) as unknown as readonly Listing[])
    : [];
  const isAgreed =
    right?.buyerId === user.id &&
    // Often it is reserved for them. Without any left, somebody has it.
    ['live', 'reserved'].includes(listing?.status) &&
    listing.quantity > 0;
  if (!isAgreed) {
    return yield* new Conflict({
      message: 'This can’t be bought for that price any more',
    });
  }
  const sold = { ...listing, price: right.price };
  return {
    sellerId: listing.sellerId,
    lines: [toLine({ listing: sold, listingId: listing.id, quantity: 1 })],
    listings: [listing],
    isAgreed,
  };
});

/** One they had before, or it is with the others from now on. */
const findAddress = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  buyer: Buyer,
  address: CheckoutAddress | undefined,
) {
  if (!address) return '';
  const { id: userId } = buyer.user;
  const known = (yield* data.all('address', {
    filters: { userId },
  })) as unknown as readonly Address[];
  const same = known.find((one) =>
    (['recipient', 'street', 'postalCode', 'city'] as const).every(
      (field) => one[field] === address[field],
    ),
  );
  if (same) return same.id;
  const usual = known.find(({ preferred }) => preferred) ?? known.at(0);
  const { id } = yield* data.create(
    'address',
    {
      country: usual?.country ?? '',
      ...address,
      userId,
      label: address.street,
      use: 'delivery',
      preferred: !known.length,
    },
    buyer,
  );
  return id;
});

/** Whoever really takes the money is asked here. */
const order = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  buyer: Buyer,
  draft: OrderDraft,
  { method }: CheckoutAnswers,
) {
  const placed = (yield* data.create(
    'order',
    { ...draft },
    buyer,
  )) as unknown as Order;
  const isPaid = isPaidAtOnce(method);
  yield* data.create(
    'payment',
    {
      orderId: placed.id,
      payerId: buyer.user.id,
      purpose: 'order',
      amount: placed.total,
      method,
      methodText: labelOf(method),
      status: isPaid ? 'paid' : 'pending',
    },
    buyer,
  );
  if (!isPaid) return placed;
  const paid = yield* data.change(
    'order',
    placed.id,
    { status: 'paid' },
    buyer,
  );
  return paid as unknown as Order;
});

/** Whatever is in there twice counts together. */
function together(lines: readonly BagLine[]): readonly BagLine[] {
  return [...groupBy(lines, lineId).values()].map((same) => ({
    ...same[0],
    quantity: same.reduce((sum, { quantity }) => sum + quantity, 0),
  }));
}

function toLine({
  listing,
  quantity,
  variant,
  version,
}: Omit<BagItem, 'id'>): OrderLine {
  const [picture] = listing.pictures;
  return {
    listingId: listing.id,
    listingName: [listing.title, version].filter(Boolean).join(', '),
    quantity,
    price: listing.price,
    ...(variant && { variant }),
    ...(version && { version }),
    ...(picture && { picture }),
  };
}
