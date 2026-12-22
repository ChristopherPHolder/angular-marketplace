import type { ClaimReason } from '@marketplace/entities/claim/model';
import type { Order, OrderLine } from '@marketplace/entities/order/model';
import { Money, sumMoney } from '@marketplace/toolkit/money';

/** How many of every line go back, in the order of the lines. */
export type ReturnedQuantities = readonly number[];

export interface ReturnMoney {
  readonly items: Money;
  /** What bringing it cost. Only comes back when everything goes back. */
  readonly delivery: Money;
  readonly total: Money;
}

/** What somebody gets back. A voucher they used takes its share. */
export function moneyBackFor(
  order: Pick<Order, 'lines' | 'subtotal' | 'delivery' | 'total'>,
  quantities: ReturnedQuantities,
): ReturnMoney {
  const { currency } = order.total;
  const picked = sumMoney(
    order.lines.map(({ price }, index) => ({
      ...price,
      amount: price.amount * (quantities[index] ?? 0),
    })),
    currency,
  );
  const paid = order.total.amount - order.delivery.amount;
  const share = order.subtotal.amount
    ? Math.min(1, paid / order.subtotal.amount)
    : 1;
  const items = { currency, amount: round(picked.amount * share) };
  const delivery = isEverything(order.lines, quantities)
    ? order.delivery
    : { currency, amount: 0 };
  return { items, delivery, total: sumMoney([items, delivery], currency) };
}

/** Whoever is the reason for a return pays for the way back. */
export function whoPaysTheWayBack(reason: ClaimReason): 'buyer' | 'seller' {
  return reason === 'changed-mind' ? 'buyer' : 'seller';
}

/** The seller has to see what is wrong before they can say yes. */
export function needsPhotos(reason: ClaimReason | undefined): boolean {
  return reason === 'damaged' || reason === 'not-as-described';
}

/** What goes back in words, such as `2 × Lamp, 1 × Chair`. */
export function listReturned(
  lines: readonly OrderLine[],
  quantities: ReturnedQuantities,
): string {
  return lines
    .flatMap(({ listingName }, index) =>
      quantities[index] ? `${quantities[index]} × ${listingName}` : [],
    )
    .join(', ');
}

function isEverything(
  lines: readonly OrderLine[],
  quantities: ReturnedQuantities,
): boolean {
  return lines.every(({ quantity }, index) => quantities[index] === quantity);
}

const round = (amount: number) => Math.round(amount * 100) / 100;
