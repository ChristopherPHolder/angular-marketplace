import type { DeliveryArea } from './delivery-area';

/** What somebody pays for delivery when they buy for so much. */
export function deliveryFeeFor(
  { fee, freeFrom }: Pick<DeliveryArea, 'fee' | 'freeFrom'>,
  total: number,
): number {
  return freeFrom && total >= freeFrom.amount ? 0 : fee.amount;
}

export function deliveryAreaProblem({
  postalCodes,
  fee,
}: Pick<DeliveryArea, 'postalCodes' | 'fee'>): string | undefined {
  if (!postalCodes.length) return 'Name at least one postal code';
  return fee.amount < 0 ? 'The fee can’t be negative' : undefined;
}
