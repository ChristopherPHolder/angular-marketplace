import type { Money } from '@marketplace/toolkit/money';
import type { RequisitionStatus } from './requisition-options';

/** One requisition, whichever source it comes from. */
export interface Requisition {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RequisitionStatus;
  readonly title: string;
  readonly requesterId: string;
  readonly requesterName: string;
  readonly companyId: string;
  readonly companyName: string;
  readonly listingId?: string;
  readonly listingName?: string;
  readonly quantity: number;
  readonly unitPrice: Money;
  readonly total: Money;
  readonly reason?: string;
  readonly approverId?: string;
  readonly approverName?: string;
  readonly answer?: string;
  readonly neededBy?: string;
  readonly createdAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RequisitionDraft = Omit<
  Requisition,
  | 'id'
  | 'requesterName'
  | 'companyName'
  | 'listingName'
  | 'total'
  | 'approverName'
  | 'createdAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: RequisitionStatus;
};
