import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const WORKFLOW_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['on', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  { value: 'on', label: 'On', tone: 'success', next: ['paused', 'archived'] },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['on', 'archived'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: [],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type WorkflowStatus = ChoiceIn<typeof WORKFLOW_STATUSES>;

export const WORKFLOW_KIND_OPTIONS = [
  { value: 'flow', label: 'Workflow', tone: 'primary' },
  { value: 'approval', label: 'Approval chain', tone: 'warning' },
  { value: 'table', label: 'Decision table', tone: 'success' },
  { value: 'data-flow', label: 'Data flow', tone: 'neutral' },
  { value: 'assistant', label: 'Assistant', tone: 'primary' },
] as const satisfies readonly KindChoice[];

export type WorkflowKind = ChoiceIn<typeof WORKFLOW_KIND_OPTIONS>;

export const WORKFLOW_TEAM_OPTIONS = [
  { value: 'orders', label: 'Orders', tone: 'neutral' },
  { value: 'stock', label: 'Stock', tone: 'neutral' },
  { value: 'customers', label: 'Customers', tone: 'neutral' },
  { value: 'money', label: 'Money', tone: 'neutral' },
  { value: 'content', label: 'Content', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type WorkflowTeam = ChoiceIn<typeof WORKFLOW_TEAM_OPTIONS>;
