import type { Book } from '@marketplace/sources/made-up/stand-in';

import { numberIn } from '@marketplace/sources/made-up/stand-in';
import { Minor, toMinor, toSeconds } from './formats';
export interface ProviderInvoiceLine {
  readonly description: string;
  readonly quantity: number;
  readonly unit_amount: Minor;
}

/** What was bought, on paper. */
export interface ProviderInvoice {
  readonly id: string;
  readonly status: string;
  readonly number: string;
  readonly order_ref: string | null;
  readonly order_number: string | null;
  readonly issued_by: string;
  readonly billed_to: string;
  readonly type: string;
  readonly lines: readonly ProviderInvoiceLine[];
  readonly subtotal: Minor;
  readonly tax: Minor;
  readonly total: Minor;
  readonly tax_percent: number;
  readonly created: number;
  readonly due_date: number;
  readonly paid_at: number | null;
}

/** What can be said about one. The rest is up to them. */
export type ProviderInvoiceInput = Omit<
  ProviderInvoice,
  'id' | 'number' | 'order_number' | 'subtotal' | 'tax' | 'total' | 'created'
>;

/** What is there on the first day. */
export function firstInvoices({
  world,
  chance,
  at,
  money,
}: Book): readonly ProviderInvoice[] {
  return world.orders.slice(0, 90).map((order, index) => {
    const orderId = order.id;
    return {
      id: `in_${index + 1}`,
      status: chance.weighted({ paid: 8, open: 2, past_due: 1 }),
      number: `INV-${3_000 + index}`,
      order_ref: orderId ? orderId : null,
      order_number: orderId ? (world.nameOf('order', orderId) ?? '') : null,
      issued_by: world.nameOf('seller', order.sellerId) ?? '',
      billed_to: world.nameOf('user', order.buyerId) ?? '',
      type: chance.weighted({ purchase: 1 }),
      lines: order.lines
        .map(({ listing, quantity }) => ({
          text: listing.title,
          quantity,
          price: listing.price,
        }))
        .map((one) => ({
          description: one.text,
          quantity: one.quantity,
          unit_amount: toMinor(one.price),
        })),
      subtotal: toMinor(money(order.total.amount - order.tax.amount)),
      tax: toMinor(order.tax),
      total: toMinor(order.total),
      tax_percent: 20,
      created: toSeconds(order.placedAt),
      due_date: toSeconds(at(chance.between(1, 30))),
      paid_at: null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newProviderInvoice(
  input: ProviderInvoiceInput,
  id: string,
  { world, at, money }: Book,
): ProviderInvoice {
  const net = input.lines.reduce(
    (all, { unit_amount, quantity }) =>
      all + (unit_amount.value * quantity) / 100,
    0,
  );
  const tax = (net * input.tax_percent) / 100;
  return {
    number: `INV-${numberIn(id)}`,
    order_number: input.order_ref
      ? (world.nameOf('order', input.order_ref) ?? input.order_ref)
      : null,
    subtotal: toMinor(money(net)),
    tax: toMinor(money(tax)),
    total: toMinor(money(net + tax)),
    created: toSeconds(at(0)),
    ...input,
    id,
  };
}
