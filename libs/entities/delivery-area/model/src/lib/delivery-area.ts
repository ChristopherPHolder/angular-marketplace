import type { Money } from '@marketplace/toolkit/money';
import type { DeliveryAreaStatus } from './delivery-area-options';

/** One delivery area, whichever source it comes from. */
export interface DeliveryArea {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: DeliveryAreaStatus;
  readonly name: string;
  readonly postalCodes: readonly string[];
  readonly fee: Money;
  readonly freeFrom?: Money;
  /** In days. */
  readonly leadDays: number;
  readonly weekdays: readonly string[];
  readonly sameDay: boolean;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type DeliveryAreaDraft = Omit<DeliveryArea, 'id' | 'status'> & {
  /** Without it, a new one starts as `active`. */
  readonly status?: DeliveryAreaStatus;
};
