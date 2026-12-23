import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { SupplierStatus } from './supplier-options';

/** One supplier, whichever source it comes from. */
export interface Supplier {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SupplierStatus;
  readonly name: string;
  readonly number: string;
  readonly logo?: Picture;
  readonly contactName: string;
  readonly email: string;
  readonly phone?: string;
  readonly street: string;
  readonly city: string;
  readonly country: string;
  readonly goods: readonly string[];
  readonly minimumOrder: Money;
  /** In days. */
  readonly deliveryDays: number;
  /** In days. */
  readonly paymentDays: number;
  /** From 0 to 100. */
  readonly onTime: number;
  /** From 0 to 100. */
  readonly faulty: number;
  readonly note?: string;
  readonly since: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SupplierDraft = Omit<
  Supplier,
  'id' | 'number' | 'onTime' | 'faulty' | 'since' | 'status'
> & {
  /** Without it, a new one starts as `proposed`. */
  readonly status?: SupplierStatus;
};
