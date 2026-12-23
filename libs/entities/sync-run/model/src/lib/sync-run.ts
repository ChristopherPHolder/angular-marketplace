import type { SyncRunDirection, SyncRunStatus } from './sync-run-options';

/** One sync run, whichever source it comes from. */
export interface SyncRun {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SyncRunStatus;
  readonly connectionName: string;
  readonly job: string;
  readonly direction: SyncRunDirection;
  readonly startedAt: string;
  readonly finishedAt?: string;
  readonly read: number;
  readonly changed: number;
  readonly failed: number;
  readonly problem?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SyncRunDraft = Omit<SyncRun, 'id' | 'status'> & {
  /** Without it, a new one starts as `running`. */
  readonly status?: SyncRunStatus;
};
