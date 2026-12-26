import type { Money } from '@marketplace/toolkit/money';
import type { PurchaseOrder, PurchaseOrderLine } from './purchase-order';

/** From here on a second person has to agree. */
const APPROVAL_FROM = 1_000;

type Line = Pick<PurchaseOrderLine, 'quantity' | 'price'>;

export function purchaseOrderTotal(
  lines: readonly Line[],
  currency: string,
): Money {
  const sum = lines.reduce(
    (all, { quantity, price }) => all + quantity * price.amount,
    0,
  );
  return { amount: Math.round(sum * 100) / 100, currency };
}

export function purchaseOrderNeedsApproval({
  total,
}: Pick<PurchaseOrder, 'total'>): boolean {
  return total.amount >= APPROVAL_FROM;
}

/** What hasn't arrived yet. */
export function openQuantity({ lines }: Pick<PurchaseOrder, 'lines'>): number {
  return lines.reduce(
    (all, { quantity, received }) => all + quantity - received,
    0,
  );
}

export function isPurchaseOrderLate(
  { status, expectedAt }: PurchaseOrder,
  now = new Date(),
): boolean {
  return (
    ['ordered', 'partly-received'].includes(status) &&
    Date.parse(expectedAt) < now.getTime()
  );
}

const goodsOf = ({ lines }: PurchaseOrder) =>
  JSON.stringify(
    lines.map(({ itemId, quantity, price }) => [
      itemId,
      quantity,
      price.amount,
    ]),
  );

/** Why it can't be like this. */
export function purchaseOrderProblem(
  after: PurchaseOrder,
  before?: PurchaseOrder,
): string | undefined {
  const { status, lines, orderedById, approvedById } = after;
  if (!lines.length) return 'There is nothing to order yet';
  if (lines.some(({ quantity }) => !Number.isInteger(quantity) || quantity < 1))
    return 'Order at least one of each';
  if (lines.some(({ received }) => received < 0))
    return 'Less than nothing can’t arrive';
  if (lines.some(({ received, quantity }) => received > quantity))
    return 'More arrived than was ordered';
  if (
    before &&
    !['draft', 'waiting'].includes(before.status) &&
    goodsOf(before) !== goodsOf(after)
  ) {
    return 'The goods can’t change once it is approved';
  }
  if (approvedById === orderedById) return 'Somebody else has to approve it';
  const isAgreed = !['draft', 'waiting', 'cancelled'].includes(status);
  if (isAgreed && purchaseOrderNeedsApproval(after) && !approvedById)
    return 'Somebody has to approve this first';
  if (status === 'received' && openQuantity(after) > 0)
    return 'Not everything is here yet';
  if (status === 'partly-received' && openQuantity(after) === 0)
    return 'Everything is here already';
  return undefined;
}
