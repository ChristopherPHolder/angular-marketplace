/** One of a few answers. The label is in English, for the `text` pipe. */
export interface WorkflowOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type WorkflowStatus = 'draft' | 'on' | 'paused' | 'archived';

/** In the order things usually go. */
export const WORKFLOW_STATUSES: readonly WorkflowOption<WorkflowStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'on', label: 'On', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type WorkflowKind =
  | 'flow'
  | 'approval'
  | 'table'
  | 'data-flow'
  | 'assistant';

export const WORKFLOW_KIND_OPTIONS: readonly WorkflowOption<WorkflowKind>[] = [
  { value: 'flow', label: 'Workflow', tone: 'primary' },
  { value: 'approval', label: 'Approval chain', tone: 'warning' },
  { value: 'table', label: 'Decision table', tone: 'success' },
  { value: 'data-flow', label: 'Data flow', tone: 'neutral' },
  { value: 'assistant', label: 'Assistant', tone: 'primary' },
];

export type WorkflowTeam =
  | 'orders'
  | 'stock'
  | 'customers'
  | 'money'
  | 'content';

export const WORKFLOW_TEAM_OPTIONS: readonly WorkflowOption<WorkflowTeam>[] = [
  { value: 'orders', label: 'Orders', tone: 'neutral' },
  { value: 'stock', label: 'Stock', tone: 'neutral' },
  { value: 'customers', label: 'Customers', tone: 'neutral' },
  { value: 'money', label: 'Money', tone: 'neutral' },
  { value: 'content', label: 'Content', tone: 'neutral' },
];

/** How to show an answer: `workflowOption(WORKFLOW_STATUSES, workflow.status)`. */
export function workflowOption<Value extends string>(
  options: readonly WorkflowOption<Value>[],
  value: Value,
): WorkflowOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
