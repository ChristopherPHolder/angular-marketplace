import type { Money } from '@marketplace/toolkit/money';
import type { ConsignmentStatus } from './consignment-options';

/** One consignment, whichever source it comes from. */
export interface Consignment {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ConsignmentStatus;
  readonly title: string;
  readonly description: string;
  readonly consignorId: string;
  readonly consignorName: string;
  readonly estimate: Money;
  readonly reserve?: Money;
  /** From 0 to 100. */
  readonly commission: number;
  readonly pieces: number;
  readonly receivedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ConsignmentDraft = Omit<
  Consignment,
  'id' | 'consignorName' | 'receivedAt' | 'status'
> & {
  /** Without it, a new one starts as `offered`. */
  readonly status?: ConsignmentStatus;
};
