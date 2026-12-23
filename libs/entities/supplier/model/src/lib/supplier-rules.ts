import type { Money } from '@marketplace/toolkit/money';
import type { Supplier } from './supplier';
import type { SupplierStatus } from './supplier-options';

/** What to call one, in a list or a page title. */
export function supplierTitle(supplier: Supplier): string {
  return supplier.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<SupplierStatus, readonly SupplierStatus[]>> = {
  proposed: ['approved', 'blocked'],
  approved: ['paused', 'blocked'],
  paused: ['approved', 'blocked'],
  blocked: ['proposed'],
};

const OPEN: readonly SupplierStatus[] = ['proposed', 'paused'];

export function nextSupplierStatuses({
  status,
}: Pick<Supplier, 'status'>): readonly SupplierStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSupplierBecome(
  { status }: Pick<Supplier, 'status'>,
  next: SupplierStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSupplierOpen({ status }: Pick<Supplier, 'status'>): boolean {
  return OPEN.includes(status);
}

/** From 0 to 100. Late goods are bad, faulty ones are worse. */
export function supplierScore({
  onTime,
  faulty,
}: Pick<Supplier, 'onTime' | 'faulty'>): number {
  return Math.max(0, Math.round(onTime - faulty * 4));
}

/** Whether they would take an order of this size. */
export function canOrderFrom(
  { status, minimumOrder }: Pick<Supplier, 'status' | 'minimumOrder'>,
  total: Money,
): boolean {
  return status === 'approved' && total.amount >= minimumOrder.amount;
}

/** Why it can't be like this. */
export function supplierProblem({
  minimumOrder,
  deliveryDays,
  paymentDays,
  goods,
  status,
}: Supplier): string | undefined {
  if (minimumOrder.amount < 0) return 'A price can’t be below zero';
  if (deliveryDays < 0 || paymentDays < 0) return 'Days can’t be below zero';
  if (status === 'approved' && !goods.length) return 'Say what they sell first';
  return undefined;
}
