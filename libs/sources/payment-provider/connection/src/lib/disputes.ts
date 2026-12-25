import type { Book } from '@marketplace/sources/made-up/stand-in';

import { Minor, toMinor, toAddress, toSeconds } from './formats';

/** Somebody wants their money back. */
export interface Dispute {
  readonly id: string;
  readonly status: string;
  readonly subject: string;
  readonly description: string;
  readonly reason: string;
  readonly requested_outcome: string;
  readonly order_ref: string;
  readonly order_number: string;
  readonly customer_id: string;
  readonly customer_name: string;
  readonly amount: Minor;
  readonly evidence_files: readonly string[];
  readonly resolution: string | null;
  readonly created: number;
  readonly evidence_due_by: number;
}

/** What can be said about one. The rest is up to them. */
export type DisputeInput = Omit<
  Dispute,
  'id' | 'order_number' | 'customer_name' | 'created'
>;

/** What is there on the first day. */
export function firstDisputes({ world, chance, at }: Book): readonly Dispute[] {
  return Array.from({ length: 40 }, (_, index) => index).map((_, index) => {
    const order = chance.pick(world.orders);
    const orderId = order.id;
    const openedById = order.buyerId;
    return {
      id: `dp_${index + 1}`,
      status: chance.weighted({
        open: 2,
        needs_response: 3,
        under_review: 2,
        escalated: 1,
        closed: 4,
      }),
      subject: chance.pick([
        'It never arrived',
        'Not as described',
        'Damaged on the way',
        'A part is missing',
      ]),
      description: chance.pick([
        'The parcel was open and one part was gone.',
        'Tracking has said the same for two weeks.',
        'The color is different from the pictures.',
      ]),
      reason: chance.pick([
        'product_not_received',
        'product_unacceptable',
        'damaged',
        'changed_mind',
        'fraudulent',
      ]),
      requested_outcome: chance.pick([
        'refund',
        'partial_refund',
        'replacement',
        'repair',
      ]),
      order_ref: orderId,
      order_number: world.nameOf('order', orderId) ?? '',
      customer_id: openedById,
      customer_name: world.nameOf('user', openedById) ?? '',
      amount: toMinor(order.total),
      evidence_files: [].map(toAddress),
      resolution: null,
      created: toSeconds(at(-chance.mostlyLow(0, 90))),
      evidence_due_by: toSeconds(at(chance.between(-2, 6))),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newDispute(
  input: DisputeInput,
  id: string,
  { world, at }: Book,
): Dispute {
  return {
    order_number: world.nameOf('order', input.order_ref) ?? input.order_ref,
    customer_name: world.nameOf('user', input.customer_id) ?? input.customer_id,
    created: toSeconds(at(0)),
    ...input,
    id,
  };
}
