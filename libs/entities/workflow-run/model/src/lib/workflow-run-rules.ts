import type { WorkflowRun, WorkflowRunStep } from './workflow-run';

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
