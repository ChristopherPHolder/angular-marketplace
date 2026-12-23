/** One of a few answers. The label is in English, for the `text` pipe. */
export interface BankTransactionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type BankTransactionStatus = 'new' | 'matched' | 'ignored';

/** In the order things usually go. */
export const BANK_TRANSACTION_STATUSES: readonly BankTransactionOption<BankTransactionStatus>[] =
  [
    { value: 'new', label: 'To match', tone: 'warning' },
    { value: 'matched', label: 'Matched', tone: 'success' },
    { value: 'ignored', label: 'Set aside', tone: 'neutral' },
  ];

export type BankTransactionMethod =
  | 'transfer'
  | 'direct-debit'
  | 'card'
  | 'fee';

export const BANK_TRANSACTION_METHOD_OPTIONS: readonly BankTransactionOption<BankTransactionMethod>[] =
  [
    { value: 'transfer', label: 'Transfer', tone: 'primary' },
    { value: 'direct-debit', label: 'Direct debit', tone: 'neutral' },
    { value: 'card', label: 'Card', tone: 'neutral' },
    { value: 'fee', label: 'Bank fee', tone: 'warning' },
  ];

/** How to show an answer: `bankTransactionOption(BANK_TRANSACTION_STATUSES, bankTransaction.status)`. */
export function bankTransactionOption<Value extends string>(
  options: readonly BankTransactionOption<Value>[],
  value: Value,
): BankTransactionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
