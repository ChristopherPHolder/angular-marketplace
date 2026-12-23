import type { RecallRemedy, RecallRisk, RecallStatus } from './recall-options';

/** One recall, whichever source it comes from. */
export interface Recall {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RecallStatus;
  readonly title: string;
  readonly number: string;
  readonly itemId: string;
  readonly itemName: string;
  readonly risk: RecallRisk;
  readonly reason: string;
  readonly instructions?: string;
  readonly remedy: RecallRemedy;
  readonly batches: readonly string[];
  readonly sold?: number;
  readonly returned: number;
  readonly ownerId?: string;
  readonly ownerName?: string;
  readonly startedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RecallDraft = Omit<
  Recall,
  | 'id'
  | 'number'
  | 'itemName'
  | 'returned'
  | 'ownerName'
  | 'startedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: RecallStatus;
};
