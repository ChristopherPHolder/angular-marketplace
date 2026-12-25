import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CONTRACT_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['review', 'cancelled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'review',
    label: 'Being agreed',
    tone: 'warning',
    next: ['signed', 'draft', 'cancelled'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'signed',
    label: 'Signed',
    tone: 'success',
    next: ['ended'],
    step: 'Mark as signed',
  },
  {
    value: 'ended',
    label: 'Ended',
    tone: 'neutral',
    next: [],
    step: 'End it',
    isFinal: true,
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

export type ContractStatus = ChoiceIn<typeof CONTRACT_STATUSES>;

export const CONTRACT_KIND_OPTIONS = [
  { value: 'supply', label: 'Supply', tone: 'primary' },
  { value: 'service', label: 'Service', tone: 'neutral' },
  { value: 'sales', label: 'Sales', tone: 'success' },
  { value: 'lease', label: 'Lease', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ContractKind = ChoiceIn<typeof CONTRACT_KIND_OPTIONS>;
