import type { SupplierPrice } from './supplier-price';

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
