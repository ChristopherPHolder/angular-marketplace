import type { ExperimentStatus } from './experiment-options';

/** One experiment, whichever source it comes from. */
export interface Experiment {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ExperimentStatus;
  readonly name: string;
  readonly hypothesis: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly measure: string;
  /** From 0 to 100. */
  readonly share: number;
  readonly lift?: number;
  readonly startedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ExperimentDraft = Omit<
  Experiment,
  'id' | 'ownerName' | 'lift' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ExperimentStatus;
};
