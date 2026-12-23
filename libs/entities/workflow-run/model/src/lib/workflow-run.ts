import type { WorkflowRunStatus } from './workflow-run-options';

export interface WorkflowRunStep {
  readonly stepId: string;
  readonly name: string;
  readonly type: string;
  readonly result: string;
  readonly port?: string;
  readonly startedAt: string;
  /** In milliseconds. */
  readonly milliseconds: number;
  readonly attempts: number;
  readonly input?: Readonly<Record<string, unknown>>;
  readonly output?: Readonly<Record<string, unknown>>;
  readonly problem?: string;
}

/** One run, whichever source it comes from. */
export interface WorkflowRun {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: WorkflowRunStatus;
  readonly number: string;
  readonly workflowId: string;
  readonly workflowName: string;
  readonly version: number;
  readonly startedBy: string;
  readonly startedById?: string;
  readonly startedByName?: string;
  readonly aboutKind?: string;
  readonly aboutId?: string;
  readonly aboutName?: string;
  readonly steps: readonly WorkflowRunStep[];
  readonly values: Readonly<Record<string, unknown>>;
  readonly isTest: boolean;
  readonly depth: number;
  readonly problem?: string;
  readonly startedAt: string;
  readonly resumeAt?: string;
  readonly finishedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type WorkflowRunDraft = Omit<
  WorkflowRun,
  | 'id'
  | 'number'
  | 'workflowName'
  | 'version'
  | 'startedById'
  | 'startedByName'
  | 'aboutName'
  | 'steps'
  | 'values'
  | 'depth'
  | 'problem'
  | 'startedAt'
  | 'resumeAt'
  | 'finishedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `running`. */
  readonly status?: WorkflowRunStatus;
};
