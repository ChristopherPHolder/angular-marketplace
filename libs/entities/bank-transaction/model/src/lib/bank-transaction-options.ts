import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const BANK_TRANSACTION_STATUSES = [
  {
    value: 'new',
    label: 'To match',
    tone: 'warning',
    next: ['matched', 'ignored'],
    isOpen: true,
    step: 'Match again',
  },
  {
    value: 'matched',
    label: 'Matched',
    tone: 'success',
    next: ['new'],
    step: 'Mark as matched',
  },
  {
    value: 'ignored',
    label: 'Set aside',
    tone: 'neutral',
    next: ['new'],
    step: 'Ignore',
  },
] as const satisfies readonly KindStatus[];

export type BankTransactionStatus = ChoiceIn<typeof BANK_TRANSACTION_STATUSES>;

export const BANK_TRANSACTION_METHOD_OPTIONS = [
  { value: 'transfer', label: 'Transfer', tone: 'primary' },
  { value: 'direct-debit', label: 'Direct debit', tone: 'neutral' },
  { value: 'card', label: 'Card', tone: 'neutral' },
  { value: 'fee', label: 'Bank fee', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type BankTransactionMethod = ChoiceIn<
  typeof BANK_TRANSACTION_METHOD_OPTIONS
>;
