import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ITEM_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['review'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'review',
    label: 'To approve',
    tone: 'warning',
    next: ['approved', 'draft'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'approved',
    label: 'Approved',
    tone: 'success',
    next: ['review', 'retired'],
    step: 'Approve',
  },
  {
    value: 'retired',
    label: 'No longer sold',
    tone: 'neutral',
    next: ['draft'],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type ItemStatus = ChoiceIn<typeof ITEM_STATUSES>;

export const ITEM_KIND_OPTIONS = [
  { value: 'single', label: 'Single item', tone: 'primary' },
  { value: 'set', label: 'Set', tone: 'success' },
  { value: 'part', label: 'Spare part', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ItemKind = ChoiceIn<typeof ITEM_KIND_OPTIONS>;
