import type { DeliveryArea } from './delivery-area';
import type { DeliveryAreaStatus } from './delivery-area-options';

/** What to call one, in a list or a page title. */
export function deliveryAreaTitle(deliveryArea: DeliveryArea): string {
  return deliveryArea.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<DeliveryAreaStatus, readonly DeliveryAreaStatus[]>
> = {
  active: ['paused'],
  paused: ['active'],
};

const OPEN: readonly DeliveryAreaStatus[] = ['paused'];

export function nextDeliveryAreaStatuses({
  status,
}: Pick<DeliveryArea, 'status'>): readonly DeliveryAreaStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canDeliveryAreaBecome(
  { status }: Pick<DeliveryArea, 'status'>,
  next: DeliveryAreaStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isDeliveryAreaOpen({
  status,
}: Pick<DeliveryArea, 'status'>): boolean {
  return OPEN.includes(status);
}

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
