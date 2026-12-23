/** One of a few answers. The label is in English, for the `text` pipe. */
export interface WorkflowRunOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type WorkflowRunStatus =
  | 'running'
  | 'waiting'
  | 'done'
  | 'failed'
  | 'stopped';

/** In the order things usually go. */
export const WORKFLOW_RUN_STATUSES: readonly WorkflowRunOption<WorkflowRunStatus>[] =
  [
    { value: 'running', label: 'Running', tone: 'primary' },
    { value: 'waiting', label: 'Waiting', tone: 'warning' },
    { value: 'done', label: 'Done', tone: 'success' },
    { value: 'failed', label: 'Failed', tone: 'danger' },
    { value: 'stopped', label: 'Stopped', tone: 'neutral' },
  ];

/** How to show an answer: `workflowRunOption(WORKFLOW_RUN_STATUSES, workflowRun.status)`. */
export function workflowRunOption<Value extends string>(
  options: readonly WorkflowRunOption<Value>[],
  value: Value,
): WorkflowRunOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
