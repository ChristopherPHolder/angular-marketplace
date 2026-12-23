import {
  Claim,
  canClaimBecome,
  isClaimOpen,
} from '@marketplace/entities/claim/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Payment } from '@marketplace/entities/payment/model';
import { HttpError } from '@marketplace/server/http';
import type { AreaMarket } from '@marketplace/server/plugins';
import type { Visitor } from '@marketplace/server/session';
import { afterCancelling } from './keep-stock';

export interface ReturnDecision {
  readonly kind: 'refund' | 'partial-refund' | 'replacement' | 'decline';
  /** Only for a part of the money, in the currency of the order. */
  readonly amount?: number;
  /** What the buyer reads. */
  readonly words: string;
  /** These can be sold again. */
  readonly backInStock?: readonly string[];
}

/**
 * A seller decides about something that went wrong. The money, another parcel and
 * the shelf follow in the same step, so that a buyer never reads “you get your
 * money back” without it being on its way.
 */
export async function decideReturn(
  { data }: AreaMarket,
  claimId: string,
  decision: ReturnDecision,
  by: Visitor,
): Promise<unknown> {
  const claim = (await data.findOne('claim', claimId)) as unknown as Claim;
  const [found] = await data.find('order', [claim.orderId]);
  const order = found as unknown as Order | undefined;
  // Somebody else's claim is as good as none.
  if (!order || !by.sellerId || order.sellerId !== by.sellerId)
    throw new HttpError(404, "This doesn't exist");
  if (!isClaimOpen(claim) || !canClaimBecome(claim, 'decided'))
    throw new HttpError(409, 'This is decided already');

  const back = await moneyBack(data, claim, order, decision);
  if (back) await data.change('payment', back.paymentId, back.changes, by);
  if (decision.kind === 'replacement') await sendAnother(data, order, by);
  for (const listingId of decision.backInStock ?? []) {
    const line = order.lines.find((one) => one.listingId === listingId);
    const [listing] = await data.find('listing', [listingId]);
    const left =
      line && listing && afterCancelling(listing as never, line.quantity);
    if (left) await data.change('listing', listingId, left, by);
  }
  return data.change(
    'claim',
    claimId,
    {
      status: 'decided',
      decision: decision.words,
      ...(back && { amount: back.amount }),
    },
    by,
  );
}

async function moneyBack(
  data: AreaMarket['data'],
  claim: Claim,
  order: Order,
  { kind, amount: part }: ReturnDecision,
) {
  if (kind !== 'refund' && kind !== 'partial-refund') return undefined;
  const payments = (await data.all('payment', {
    filters: { orderId: order.id },
  })) as unknown as readonly Payment[];
  const paid = payments.find(({ status }) =>
    ['paid', 'partly-refunded'].includes(status),
  );
  if (!paid) throw new HttpError(409, 'Nothing was paid for this order');
  const already = paid.refunded?.amount ?? 0;
  const left = round(paid.amount.amount - already);
  const wanted = kind === 'refund' ? Math.min(claim.amount.amount, left) : part;
  if (!wanted || wanted <= 0 || wanted > left)
    throw new HttpError(400, 'That is more than what was paid');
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
}

/** Another parcel to pack, with a label of its own. */
async function sendAnother(
  data: AreaMarket['data'],
  order: Order,
  by: Visitor,
): Promise<void> {
  if (order.deliveryMode === 'pickup' || order.deliveryMode === 'digital')
    return;
  const [seller] = await data.find('seller', [order.sellerId]);
  await data.create(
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
}

const round = (amount: number) => Math.round(amount * 100) / 100;
