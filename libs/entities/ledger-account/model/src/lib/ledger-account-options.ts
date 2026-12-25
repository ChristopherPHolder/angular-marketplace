import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const LEDGER_ACCOUNT_STATUSES = [
  {
    value: 'open',
    label: 'In use',
    tone: 'success',
    next: ['locked', 'closed'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'locked',
    label: 'Locked',
    tone: 'warning',
    next: ['open', 'closed'],
    isOpen: true,
    step: 'Lock',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: [],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type LedgerAccountStatus = ChoiceIn<typeof LEDGER_ACCOUNT_STATUSES>;

export const LEDGER_ACCOUNT_KIND_OPTIONS = [
  { value: 'asset', label: 'Owned', tone: 'primary' },
  { value: 'liability', label: 'Owed', tone: 'warning' },
  { value: 'equity', label: 'Capital', tone: 'neutral' },
  { value: 'income', label: 'Income', tone: 'success' },
  { value: 'expense', label: 'Costs', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type LedgerAccountKind = ChoiceIn<typeof LEDGER_ACCOUNT_KIND_OPTIONS>;
