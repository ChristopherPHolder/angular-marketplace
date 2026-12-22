import type { ClaimReason, ClaimWish } from '@marketplace/entities/claim/model';
import type { Order } from '@marketplace/entities/order/model';

/** Something that can be wrong, and what helps. */
export interface Problem {
  readonly reason: ClaimReason;
  readonly label: string;
  readonly description: string;
  readonly wishes: readonly ClaimWish[];
  readonly needsPhotos: boolean;
}

const PROBLEMS: readonly Problem[] = [
  {
    reason: 'not-arrived',
    label: 'It never arrived',
    description: 'We ask the carrier too.',
    wishes: ['refund', 'replacement'],
    needsPhotos: false,
  },
  {
    reason: 'damaged',
    label: 'It is broken',
    description: 'Show the damage, and the box if it was hit.',
    wishes: ['refund', 'partial-refund', 'replacement', 'repair'],
    needsPhotos: true,
  },
  {
    reason: 'not-as-described',
    label: 'It isn’t what was promised',
    description: 'Show what differs from the listing.',
    wishes: ['refund', 'partial-refund', 'replacement'],
    needsPhotos: true,
  },
  {
    reason: 'unknown-payment',
    label: 'I paid twice, or too much',
    description: 'We compare it with the payment.',
    wishes: ['refund', 'partial-refund'],
    needsPhotos: false,
  },
];

/** What can be wrong with an order as it stands. Nothing breaks before it arrives. */
export function problemsWith(
  order: Pick<Order, 'status' | 'expectedAt' | 'placedAt'>,
  now = new Date(),
): readonly Problem[] {
  const fits: Readonly<Record<ClaimReason, boolean>> = {
    'not-arrived': shouldBeHere(order, now) && order.status !== 'returned',
    damaged: order.status === 'delivered',
    'not-as-described': order.status === 'delivered',
    'unknown-payment': order.status !== 'placed',
    'changed-mind': false,
  };
  return PROBLEMS.filter(({ reason }) => fits[reason]);
}

/** Carriers call it delivered when it lies with a neighbour, so that counts too. */
function shouldBeHere(
  {
    status,
    placedAt,
    expectedAt = placedAt,
  }: Pick<Order, 'status' | 'expectedAt' | 'placedAt'>,
  now: Date,
): boolean {
  if (status === 'cancelled' || status === 'placed') return false;
  return status === 'delivered' || Date.parse(expectedAt) < now.getTime();
}
