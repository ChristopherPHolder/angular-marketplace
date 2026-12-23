import type { WorkflowRun, WorkflowRunStep } from './workflow-run';
import type { WorkflowRunStatus } from './workflow-run-options';

/** What to call one, in a list or a page title. */
export function workflowRunTitle(workflowRun: WorkflowRun): string {
  return `${workflowRun.number}: ${workflowRun.workflowName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<WorkflowRunStatus, readonly WorkflowRunStatus[]>> =
  {
    running: ['waiting', 'done', 'failed', 'stopped'],
    waiting: ['running', 'done', 'failed', 'stopped'],
    done: [],
    failed: ['running', 'stopped'],
    stopped: [],
  };

const OPEN: readonly WorkflowRunStatus[] = ['running', 'waiting', 'failed'];

export function nextWorkflowRunStatuses({
  status,
}: Pick<WorkflowRun, 'status'>): readonly WorkflowRunStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canWorkflowRunBecome(
  { status }: Pick<WorkflowRun, 'status'>,
  next: WorkflowRunStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isWorkflowRunOpen({
  status,
}: Pick<WorkflowRun, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Where it is, or where it ended. */
export function currentRunStep({
  steps,
}: Pick<WorkflowRun, 'steps'>): WorkflowRunStep | undefined {
  return (
    steps.find(({ result }) => result === 'waiting' || result === 'failed') ??
    steps.at(-1)
  );
}

/** How long it worked, in milliseconds, without the time it waited for somebody. */
export function runDuration({ steps }: Pick<WorkflowRun, 'steps'>): number {
  return steps.reduce((sum, { milliseconds }) => sum + milliseconds, 0);
}

/** The steps that didn't work at once. */
export function triedAgain({
  steps,
}: Pick<WorkflowRun, 'steps'>): readonly WorkflowRunStep[] {
  return steps.filter(({ attempts }) => attempts > 1);
}
