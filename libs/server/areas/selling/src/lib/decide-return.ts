import { Effect, Schema } from 'effect';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Payment } from '@marketplace/entities/payment/model';
import {
  Conflict,
  NotFound,
  Unreadable,
  oneOf,
  textUpTo,
} from '@marketplace/server/http';
import type { AreaMarket } from '@marketplace/server/plugins';
import type { Visitor } from '@marketplace/server/session';
import { afterCancelling } from './keep-stock';

export const ReturnDecision = Schema.Struct({
  kind: oneOf(['refund', 'partial-refund', 'replacement', 'decline']),
  /** Only for a part of the money, in the currency of the order. */
  amount: Schema.optionalKey(Schema.Finite.check(Schema.isGreaterThan(0))),
  /** What the buyer reads. */
  words: textUpTo(1000, 1),
  /** These can be sold again. */
  backInStock: Schema.optionalKey(
    Schema.Array(textUpTo(100)).check(Schema.isMaxLength(100)),
  ),
});
export type ReturnDecision = typeof ReturnDecision.Type;

/**
 * A seller decides about something that went wrong. The money, another parcel and
 * the shelf follow in the same step, so that a buyer never reads “you get your
 * money back” without it being on its way.
 */
export const decideReturn = Effect.fn('decideReturn')(function* (
  { data }: AreaMarket,
  claimId: string,
  decision: ReturnDecision,
  by: Visitor,
) {
  const claim = (yield* data.findOne('claim', claimId)) as unknown as Claim;
  const [found] = yield* data.find('order', [claim.orderId]);
  const order = found as unknown as Order | undefined;
  // Somebody else's claim is as good as none.
  if (!order || !by.sellerId || order.sellerId !== by.sellerId)
    return yield* new NotFound();
  if (!CLAIM_KIND.isOpen(claim) || !CLAIM_KIND.canBecome(claim, 'decided'))
    return yield* new Conflict({ message: 'This is decided already' });

  const back = yield* moneyBack(data, claim, order, decision);
  if (back) yield* data.change('payment', back.paymentId, back.changes, by);
  if (decision.kind === 'replacement') yield* sendAnother(data, order, by);
  for (const listingId of decision.backInStock ?? []) {
    const line = order.lines.find((one) => one.listingId === listingId);
    const [listing] = yield* data.find('listing', [listingId]);
    const left =
      line && listing && afterCancelling(listing as never, line.quantity);
    if (left) yield* data.change('listing', listingId, left, by);
  }
  return yield* data.change(
    'claim',
    claimId,
    {
      status: 'decided',
      decision: decision.words,
      ...(back && { amount: back.amount }),
    },
    by,
  );
});

const moneyBack = Effect.fnUntraced(function* (
  data: AreaMarket['data'],
  claim: Claim,
  order: Order,
  { kind, amount: part }: ReturnDecision,
) {
  if (kind !== 'refund' && kind !== 'partial-refund') return undefined;
  const payments = (yield* data.all('payment', {
    filters: { orderId: order.id },
  })) as unknown as readonly Payment[];
  const paid = payments.find(({ status }) =>
    ['paid', 'partly-refunded'].includes(status),
  );
  if (!paid) {
    return yield* new Conflict({ message: 'Nothing was paid for this order' });
  }
  const already = paid.refunded?.amount ?? 0;
  const left = round(paid.amount.amount - already);
  const wanted = kind === 'refund' ? Math.min(claim.amount.amount, left) : part;
  if (!wanted || wanted <= 0 || wanted > left)
    return yield* new Unreadable({
      message: 'That is more than what was paid',
    });
  const refunded = round(already + wanted);
  const { currency } = paid.amount;
  return {
    paymentId: paid.id,
    amount: { amount: wanted, currency },
    changes: {
      status:
        refunded >= paid.amount.amount
          ? ('refunded' as const)
          : ('partly-refunded' as const),
      refunded: { amount: refunded, currency },
    },
  };
});

/** Another parcel to pack, with a label of its own. */
const sendAnother = Effect.fnUntraced(function* (
  data: AreaMarket['data'],
  order: Order,
  by: Visitor,
) {
  if (order.deliveryMode === 'pickup' || order.deliveryMode === 'digital')
    return;
  const [seller] = yield* data.find('seller', [order.sellerId]);
  yield* data.create(
    'shipment',
    {
      trackingNumber: `HH${order.number.replace(/\D/g, '')}-2`,
      orderId: order.id,
      carrier:
        order.deliveryMode === 'freight' ? 'Heavy Haul' : 'Pellworth Post',
      direction: 'outbound',
      fromAddressId: seller?.['addressId'] ?? order.addressId,
      toAddressId: order.addressId,
      weight: 1,
      parcels: 1,
      events: [],
    },
    by,
  );
});

const round = (amount: number) => Math.round(amount * 100) / 100;
