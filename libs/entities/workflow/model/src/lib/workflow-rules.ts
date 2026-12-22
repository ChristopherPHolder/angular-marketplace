import type { Workflow } from './workflow';
import type { WorkflowStatus } from './workflow-options';

/** What to call one, in a list or a page title. */
export function workflowTitle(workflow: Workflow): string {
  return workflow.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<WorkflowStatus, readonly WorkflowStatus[]>> = {
  draft: ['on', 'archived'],
  on: ['paused', 'archived'],
  paused: ['on', 'archived'],
  archived: [],
};

const OPEN: readonly WorkflowStatus[] = ['draft', 'paused'];

export function nextWorkflowStatuses({
  status,
}: Pick<Workflow, 'status'>): readonly WorkflowStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canWorkflowBecome(
  { status }: Pick<Workflow, 'status'>,
  next: WorkflowStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isWorkflowOpen({ status }: Pick<Workflow, 'status'>): boolean {
  return OPEN.includes(status);
}

/** What runs now. Whatever was changed since is only a draft. */
export function publishedDefinition({
  versions,
  version,
}: Pick<Workflow, 'versions' | 'version'>): Workflow['definition'] | undefined {
  return versions.find(({ number }) => number === version)?.definition;
}

/** What nobody had to do by hand, in whole hours. */
export function hoursSaved({
  runs,
  minutesSaved,
  successRate,
}: Pick<Workflow, 'runs' | 'minutesSaved' | 'successRate'>): number {
  return Math.round((runs * (successRate / 100) * minutesSaved) / 60);
}

/** Whether somebody should have a look. One that never ran can't be judged. */
export function workflowHealth({
  status,
  runs,
  successRate,
}: Pick<Workflow, 'status' | 'runs' | 'successRate'>):
  | 'good'
  | 'watch'
  | 'bad'
  | 'off' {
  if (status !== 'on') return 'off';
  if (!runs || successRate >= 95) return 'good';
  return successRate >= 80 ? 'watch' : 'bad';
}

/** Why it can't be like this. */
export function workflowProblem({
  status,
  version,
  limitPerHour,
  minutesSaved,
}: Workflow): string | undefined {
  if (status === 'on' && !version) return 'Publish it before you switch it on';
  if (limitPerHour < 1 || limitPerHour > 1_000)
    return 'It can run between 1 and 1,000 times an hour';
  if (minutesSaved < 0) return 'It can’t save less than nothing';
  return undefined;
}
