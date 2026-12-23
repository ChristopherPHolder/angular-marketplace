import type { GoalStatus } from './goal-options';

/** One goal, whichever source it comes from. */
export interface Goal {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: GoalStatus;
  readonly title: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly measure: string;
  readonly target: number;
  readonly current: number;
  readonly dueAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type GoalDraft = Omit<Goal, 'id' | 'ownerName' | 'status'> & {
  /** Without it, a new one starts as `on-track`. */
  readonly status?: GoalStatus;
};
