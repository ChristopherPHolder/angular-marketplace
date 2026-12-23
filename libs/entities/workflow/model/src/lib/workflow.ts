import type {
  WorkflowKind,
  WorkflowStatus,
  WorkflowTeam,
} from './workflow-options';

export interface WorkflowVersion {
  readonly number: number;
  readonly note: string;
  readonly publishedById: string;
  readonly publishedByName: string;
  readonly publishedAt: string;
  readonly definition: Readonly<Record<string, unknown>>;
}

/** One workflow, whichever source it comes from. */
export interface Workflow {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: WorkflowStatus;
  readonly name: string;
  readonly kind: WorkflowKind;
  readonly purpose?: string;
  readonly team: WorkflowTeam;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly trigger?: string;
  readonly definition: Readonly<Record<string, unknown>>;
  readonly limitPerHour: number;
  readonly minutesSaved: number;
  readonly version: number;
  readonly versions: readonly WorkflowVersion[];
  readonly runs: number;
  /** From 0 to 100. */
  readonly successRate: number;
  readonly lastRunAt?: string;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type WorkflowDraft = Omit<
  Workflow,
  | 'id'
  | 'ownerName'
  | 'version'
  | 'versions'
  | 'runs'
  | 'successRate'
  | 'lastRunAt'
  | 'updatedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: WorkflowStatus;
};
