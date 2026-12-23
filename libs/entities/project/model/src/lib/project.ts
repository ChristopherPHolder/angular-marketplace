import type { Money } from '@marketplace/toolkit/money';
import type { ProjectStatus } from './project-options';

/** One project, whichever source it comes from. */
export interface Project {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ProjectStatus;
  readonly name: string;
  readonly summary?: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly budget: Money;
  readonly spent: Money;
  /** From 0 to 100. */
  readonly progress: number;
  readonly startsAt: string;
  readonly dueAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ProjectDraft = Omit<Project, 'id' | 'ownerName' | 'status'> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: ProjectStatus;
};
