import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const RECALL_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['open', 'cancelled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'open',
    label: 'Running',
    tone: 'danger',
    next: ['done'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'success',
    next: [],
    step: 'Mark as done',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type RecallStatus = ChoiceIn<typeof RECALL_STATUSES>;

export const RECALL_RISK_OPTIONS = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'serious', label: 'Serious', tone: 'warning' },
  { value: 'dangerous', label: 'Dangerous', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type RecallRisk = ChoiceIn<typeof RECALL_RISK_OPTIONS>;

export const RECALL_REMEDY_OPTIONS = [
  { value: 'refund', label: 'Money back', tone: 'neutral' },
  { value: 'replace', label: 'A new one', tone: 'neutral' },
  { value: 'repair', label: 'Repair', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type RecallRemedy = ChoiceIn<typeof RECALL_REMEDY_OPTIONS>;
