import type { Book } from './book';

import { numberIn } from './book';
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

/** What is there on the first day. */
export function firstCharges({ world, chance }: Book): readonly Charge[] {
  return world.orders.map((order, index) => {
    const orderId = order.id;
    const payerId = order.buyerId;
    return {
      id: `ch_${index + 1}`,
      status: chance.weighted({
        succeeded: 20,
        requires_action: 1,
        requires_capture: 2,
        refunded: 1,
        partially_refunded: 1,
        disputed: 1,
        failed: 1,
      }),
      reference: `P-${88_100 + index}`,
      order_ref: orderId ? orderId : null,
      order_number: orderId ? (world.nameOf('order', orderId) ?? '') : null,
      customer_id: payerId,
      customer_name: world.nameOf('user', payerId) ?? '',
      purpose: chance.weighted({ order: 1 }),
      amount: toMinor(order.total),
      amount_refunded: null,
      method_type: chance.weighted({
        card: 5,
        bank_debit: 2,
        wallet: 2,
        pay_later: 1,
      }),
      method_details: chance.pick([
        'Card ending in 4242',
        'Account ending in 881',
      ]),
      risk_score: chance.between(0, 95),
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
