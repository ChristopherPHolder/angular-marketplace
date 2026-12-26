import { pursesOf } from '@marketplace/sources/made-up/world';
import type { Book } from '@marketplace/sources/made-up/stand-in';
import { numberIn } from '@marketplace/sources/made-up/stand-in';
import { Minor, toMinor, toSeconds } from './formats';

/** Money somebody paid, or is about to. */
export interface Charge {
  readonly id: string;
  readonly status: string;
  readonly reference: string;
  readonly order_ref: string | null;
  readonly order_number: string | null;
  readonly customer_id: string;
  readonly customer_name: string;
  readonly purpose: string;
  readonly amount: Minor;
  readonly amount_refunded: Minor | null;
  readonly method_type: string;
  readonly method_details: string;
  readonly risk_score: number;
  readonly created: number;
  readonly available_on: number | null;
}

/** What can be said about one. The rest is up to them. */
export type ChargeInput = Omit<
  Charge,
  | 'id'
  | 'reference'
  | 'order_number'
  | 'customer_name'
  | 'amount_refunded'
  | 'risk_score'
  | 'created'
  | 'available_on'
>;

const DETAILS = {
  card: 'Card ending in',
  bank_debit: 'Account ending in',
  wallet: 'Wallet',
  pay_later: 'Four payments',
};

/** What is there on the first day. */
export function firstCharges({ world, chance }: Book): readonly Charge[] {
  const purseOf = pursesOf(world.orders.map(({ buyerId }) => buyerId));
  return world.orders.map((order, index) => {
    const orderId = order.id;
    const payerId = order.buyerId;
    const { digits, isStolen } = purseOf(payerId);
    const status = chance.weighted({
      succeeded: 20,
      requires_action: 1,
      requires_capture: 2,
      refunded: 1,
      partially_refunded: 1,
      disputed: 1,
      failed: 1,
    });
    const method = chance.weighted({
      card: 5,
      bank_debit: 2,
      wallet: 2,
      pay_later: 1,
    });
    const hasDigits = method === 'card' || method === 'bank_debit';
    return {
      id: `ch_${index + 1}`,
      // Whoever the card belongs to wants the money back.
      status: isStolen && status === 'succeeded' ? 'disputed' : status,
      reference: `P-${88_100 + index}`,
      order_ref: orderId ? orderId : null,
      order_number: orderId ? (world.nameOf('order', orderId) ?? '') : null,
      customer_id: payerId,
      customer_name: world.nameOf('user', payerId) ?? '',
      purpose: chance.weighted({ order: 1 }),
      amount: toMinor(order.total),
      amount_refunded: null,
      method_type: method,
      method_details: hasDigits
        ? `${DETAILS[method]} ${digits}`
        : DETAILS[method],
      risk_score: isStolen ? 88 : chance.between(0, 95),
      created: toSeconds(order.placedAt),
      available_on: null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newCharge(
  input: ChargeInput,
  id: string,
  { world, at }: Book,
): Charge {
  return {
    reference: `P-${numberIn(id)}`,
    order_number: input.order_ref
      ? (world.nameOf('order', input.order_ref) ?? input.order_ref)
      : null,
    customer_name: world.nameOf('user', input.customer_id) ?? input.customer_id,
    amount_refunded: null,
    risk_score: 0,
    created: toSeconds(at(0)),
    available_on: null,
    ...input,
    id,
  };
}
