import type { Money } from '@marketplace/toolkit/money';
import type { SupplierPrice } from './supplier-price';
import type { SupplierPriceStatus } from './supplier-price-options';

/** What to call one, in a list or a page title. */
export function supplierPriceTitle(supplierPrice: SupplierPrice): string {
  return `${supplierPrice.itemName}, ${supplierPrice.supplierName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<SupplierPriceStatus, readonly SupplierPriceStatus[]>
> = {
  asked: ['offered', 'ended'],
  offered: ['agreed', 'ended'],
  agreed: ['ended'],
  ended: ['asked'],
};

const OPEN: readonly SupplierPriceStatus[] = ['asked', 'offered'];

export function nextSupplierPriceStatuses({
  status,
}: Pick<SupplierPrice, 'status'>): readonly SupplierPriceStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSupplierPriceBecome(
  { status }: Pick<SupplierPrice, 'status'>,
  next: SupplierPriceStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSupplierPriceOpen({
  status,
}: Pick<SupplierPrice, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Agreed, and not run out. */
export function isSupplierPriceValid(
  { status, validUntil }: Pick<SupplierPrice, 'status' | 'validUntil'>,
  now = new Date(),
): boolean {
  return (
    status === 'agreed' &&
    (!validUntil || Date.parse(validUntil) >= now.getTime())
  );
}

/** The cheapest that can be had for this many. */
export function bestSupplierPrice(
  prices: readonly SupplierPrice[],
  quantity: number,
  now = new Date(),
): SupplierPrice | undefined {
  return prices
    .filter(
      (one) =>
        isSupplierPriceValid(one, now) && quantity >= one.minimumQuantity,
    )
    .sort((one, other) => one.price.amount - other.price.amount)[0];
}

/** Why it can't be like this. */
export function supplierPriceProblem({
  price,
  minimumQuantity,
  deliveryDays,
  status,
}: SupplierPrice): string | undefined {
  if (price.amount < 0) return 'A price can’t be below zero';
  if (minimumQuantity < 1) return 'Order at least one of each';
  if (deliveryDays < 0) return 'Days can’t be below zero';
  if (status === 'agreed' && !price.amount) return 'Say what it costs first';
  return undefined;
}
