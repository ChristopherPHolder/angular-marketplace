import type { Money } from '@marketplace/toolkit/money';
import type { RepairStatus } from './repair-options';

/** One repair, whichever source it comes from. */
export interface Repair {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RepairStatus;
  readonly fault: string;
  readonly userId: string;
  readonly userName: string;
  readonly itemId?: string;
  readonly itemName?: string;
  readonly diagnosis?: string;
  readonly estimate?: Money;
  readonly cost?: Money;
  readonly warranty: boolean;
  /** In minutes. */
  readonly minutesWorked: number;
  readonly receivedAt: string;
  readonly promisedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RepairDraft = Omit<
  Repair,
  'id' | 'userName' | 'itemName' | 'minutesWorked' | 'receivedAt' | 'status'
> & {
  /** Without it, a new one starts as `received`. */
  readonly status?: RepairStatus;
};
