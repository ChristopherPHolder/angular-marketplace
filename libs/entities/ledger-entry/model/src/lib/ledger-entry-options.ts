import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const LEDGER_ENTRY_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['posted', 'cancelled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'posted',
    label: 'Posted',
    tone: 'success',
    next: ['cancelled'],
    step: 'Post it',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'danger',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type LedgerEntryStatus = ChoiceIn<typeof LEDGER_ENTRY_STATUSES>;

export const LEDGER_ENTRY_SIDE_OPTIONS = [
  { value: 'debit', label: 'Debit', tone: 'primary' },
  { value: 'credit', label: 'Credit', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type LedgerEntrySide = ChoiceIn<typeof LEDGER_ENTRY_SIDE_OPTIONS>;
