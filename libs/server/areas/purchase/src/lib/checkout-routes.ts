import { Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { ORDER_DELIVERY_MODE_OPTIONS } from '@marketplace/entities/order/model';
import { PAYMENT_METHOD_OPTIONS } from '@marketplace/entities/payment/model';
import type { CheckoutAnswer } from '@marketplace/purchase/checkout/util';
import {
  answerOf,
  oneOf,
  refusals,
  sourceId,
  textUpTo,
  wholeBetween,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { placeOrders } from './place-orders';

const words = (most: number) => textUpTo(most).check(Schema.isPattern(/\S/));

const valuesOf = <Value extends string>(
  options: readonly { readonly value: Value }[],
) => options.map(({ value }) => value);

const CheckoutApi = HttpApi.make('checkout').add(
  HttpApiGroup.make('checkout')
    .add(
      HttpApiEndpoint.post('pay', '/checkout', {
        params: inMarket,
        payload: Schema.Struct({
          lines: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                listingId: sourceId,
                quantity: wholeBetween(1, 10_000),
                variant: Schema.optionalKey(textUpTo(200)),
              }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          ),
          offerId: Schema.optionalKey(sourceId),
          bidId: Schema.optionalKey(sourceId),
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
        }),
        success: answerOf<CheckoutAnswer>(),
        error: refusals,
      }),
    )
    .annotateEndpoints(Access, whenSignedIn)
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
    return all.handle(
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
    );
  }),
);

/** From a full bag to a paid order. */
export const checkoutRoutes = HttpApiBuilder.layer(CheckoutApi).pipe(
  Layer.provide(handlers),
);
