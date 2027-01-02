import { Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  ORDER_DELIVERY_MODE_OPTIONS,
  type Order,
} from '@marketplace/entities/order/model';
import { PAYMENT_METHOD_OPTIONS } from '@marketplace/entities/payment/model';
import type {
  CheckoutAnswer,
  GuestAnswer,
  GuestOrdersAnswer,
  GuestWish,
} from '@marketplace/purchase/checkout/util';
import {
  answerOf,
  clientAddress,
  makeRateLimiter,
  oneOf,
  refusals,
  sourceId,
  textUpTo,
  wholeBetween,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaMarket,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { makeGuestOrders } from './guest-orders';
import { payOrder } from './pay-order';
import { placeGuestOrders, placeOrders } from './place-orders';

const words = (most: number) => textUpTo(most).check(Schema.isPattern(/\S/));

const valuesOf = <Value extends string>(
  options: readonly { readonly value: Value }[],
) => options.map(({ value }) => value);

const line = Schema.Struct({
  listingId: sourceId,
  quantity: wholeBetween(1, 10_000),
  variant: Schema.optionalKey(textUpTo(200)),
});
const lines = Schema.Array(line).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100),
);
/** What the form of a market asks, whoever fills it in. */
const answers = {
  address: Schema.optionalKey(
    Schema.Struct({
      recipient: words(200),
      extra: Schema.optionalKey(textUpTo(200)),
      street: words(200),
      postalCode: words(20),
      city: words(200),
      country: Schema.optionalKey(textUpTo(60)),
      phone: Schema.optionalKey(textUpTo(60)),
    }),
  ),
  deliveryMode: oneOf(valuesOf(ORDER_DELIVERY_MODE_OPTIONS)),
  method: oneOf(valuesOf(PAYMENT_METHOD_OPTIONS)),
  note: Schema.optionalKey(textUpTo(2000)),
};

const CheckoutApi = HttpApi.make('checkout').add(
  HttpApiGroup.make('checkout')
    .add(
      HttpApiEndpoint.post('pay', '/checkout', {
        params: inMarket,
        payload: Schema.Struct({
          ...answers,
          lines: Schema.optionalKey(lines),
          offerId: Schema.optionalKey(sourceId),
          bidId: Schema.optionalKey(sourceId),
        }),
        success: answerOf<CheckoutAnswer>(),
        error: refusals,
      })
        .annotate(
          Does,
          'Buys and pays what is in the lines, or an offer or bid that was accepted. It costs the person money',
        )
        .annotate(Access, whenSignedIn),
      HttpApiEndpoint.post('payOrder', '/order-payments', {
        params: inMarket,
        payload: Schema.Struct({ orderId: sourceId, method: answers.method }),
        success: answerOf<Order>(),
        error: refusals,
      })
        .annotate(
          Does,
          'Pays an order that isn’t paid yet. It costs the person money',
        )
        .annotate(Access, whenSignedIn),
      HttpApiEndpoint.post('payAsGuest', '/guest-checkout', {
        params: inMarket,
        payload: Schema.Struct({
          ...answers,
          lines,
          guest: Schema.Struct({
            name: words(200),
            email: textUpTo(254).check(Schema.isPattern(/^\S+@\S+$/)),
            phone: Schema.optionalKey(textUpTo(60)),
          }),
        }),
        success: answerOf<GuestAnswer>(),
        error: refusals,
      }).annotate(
        Does,
        'Buys and pays without an account. It costs somebody money',
      ),
      // Whoever has the key was given it.
      HttpApiEndpoint.get('guestOrders', '/guest-orders/:key', {
        params: { ...inMarket, key: textUpTo(100) },
        success: answerOf<GuestOrdersAnswer>(),
        error: refusals,
      }).annotate(Does, 'The orders of a guest, by the key they got'),
      HttpApiEndpoint.post('claimGuestOrders', '/guest-orders/:key/owner', {
        params: { ...inMarket, key: textUpTo(100) },
        success: answerOf<GuestOrdersAnswer>(),
        error: refusals,
      })
        .annotate(
          Does,
          'Moves the orders of a guest to the account of the person',
        )
        .annotate(Access, whenSignedIn),
    )
    .prefix(areaPath('purchase'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  CheckoutApi,
  'checkout',
  Effect.fnUntraced(function* (all) {
    // Two who want the last one must not both get it.
    const turnIn = yield* forEachMarket(() => Semaphore.make(1));
    const guestsOf = yield* forEachMarket(makeGuestOrders);
    // Nobody else says who they are, and each time somebody gets an e-mail.
    const perGuest = yield* makeRateLimiter({
      what: 'guest-orders',
      most: 20,
      period: '10 minutes',
    });
    return all
      .handle(
        'pay',
        Effect.fnUntraced(function* ({ payload }) {
          const buyer = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          const turn = yield* turnIn(market);
          const orders = yield* turn.withPermit(
            // A browser that is closed halfway would leave half an order.
            Effect.uninterruptible(placeOrders(market, buyer, payload)),
          );
          return { orders };
        }),
      )
      .handle(
        'payOrder',
        Effect.fnUntraced(function* ({ payload }) {
          const buyer = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          const turn = yield* turnIn(market);
          // Two clicks must not pay twice.
          return yield* turn.withPermit(
            Effect.uninterruptible(payOrder(market, buyer, payload)),
          );
        }),
      )
      .handle(
        'payAsGuest',
        Effect.fnUntraced(function* ({ payload }) {
          const market = yield* CurrentAreaMarket;
          const address = yield* clientAddress;
          yield* perGuest.check(address);
          yield* perGuest.count(address);
          const turn = yield* turnIn(market);
          const guests = yield* guestsOf(market);
          return yield* turn.withPermit(
            Effect.uninterruptible(sellToGuest(market, guests, payload)),
          );
        }),
      )
      .handle(
        'guestOrders',
        Effect.fnUntraced(function* ({ params }) {
          const guests = yield* guestsOf(yield* CurrentAreaMarket);
          return yield* guests.find(params.key, yield* CurrentVisitor);
        }),
      )
      .handle(
        'claimGuestOrders',
        Effect.fnUntraced(function* ({ params }) {
          const owner = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          const turn = yield* turnIn(market);
          const guests = yield* guestsOf(market);
          return yield* turn.withPermit(
            Effect.uninterruptible(guests.claim(params.key, owner)),
          );
        }),
      );
  }),
);

const sellToGuest = Effect.fnUntraced(function* (
  market: AreaMarket,
  guests: Effect.Success<ReturnType<typeof makeGuestOrders>>,
  wish: GuestWish,
) {
  const { guestId, orders } = yield* placeGuestOrders(market, wish);
  const key = yield* guests.keep(orders);
  yield* market.people.tell(guestId, {
    topic: 'order.placed',
    text: 'Thank you. Here you see how far your order is.',
    tone: 'success',
    action: {
      label: 'See your order',
      name: 'guest-order.open',
      params: { key },
    },
  });
  return { orders, key };
});

/** From a full bag to a paid order. */
export const checkoutRoutes = routesOf(CheckoutApi).pipe(
  Layer.provide(handlers),
);
