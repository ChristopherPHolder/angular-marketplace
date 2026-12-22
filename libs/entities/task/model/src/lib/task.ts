import type {
  TaskAboutKind,
  TaskKind,
  TaskPriority,
  TaskStatus,
} from './task-options';

export interface TaskStep {
  readonly text: string;
  readonly done: boolean;
}

/** One task, whichever source it comes from. */
export interface Task {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: TaskStatus;
  readonly title: string;
  readonly kind: TaskKind;
  readonly note?: string;
  readonly priority: TaskPriority;
  readonly assigneeId?: string;
  readonly assigneeName?: string;
  readonly createdById: string;
  readonly createdByName: string;
  readonly aboutKind?: TaskAboutKind;
  readonly aboutId?: string;
  readonly aboutName?: string;
  readonly steps: readonly TaskStep[];
  readonly dueAt: string;
  readonly createdAt: string;
  readonly finishedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type TaskDraft = Omit<
  Task,
  | 'id'
  | 'assigneeName'
  | 'createdByName'
  | 'aboutName'
  | 'createdAt'
  | 'finishedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: TaskStatus;
};
