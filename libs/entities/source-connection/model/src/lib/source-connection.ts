import type {
  SourceConnectionSchedule,
  SourceConnectionStatus,
} from './source-connection-options';

/** One connected source, whichever source it comes from. */
export interface SourceConnection {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SourceConnectionStatus;
  readonly name: string;
  readonly source: string;
  readonly marketId: string;
  readonly marketName: string;
  readonly provides: readonly string[];
  readonly address: string;
  readonly keyHint?: string;
  readonly schedule: SourceConnectionSchedule;
  readonly items: number;
  /** From 0 to 100. */
  readonly successRate: number;
  /** In milliseconds. */
  readonly milliseconds: number;
  readonly lastError?: string;
  readonly lastRunAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SourceConnectionDraft = Omit<
  SourceConnection,
  | 'id'
  | 'marketName'
  | 'keyHint'
  | 'items'
  | 'successRate'
  | 'milliseconds'
  | 'lastError'
  | 'lastRunAt'
  | 'status'
> & {
  /** Without it, a new one starts as `setup`. */
  readonly status?: SourceConnectionStatus;
};
