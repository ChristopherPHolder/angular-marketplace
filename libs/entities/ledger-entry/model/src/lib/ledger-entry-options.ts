/** One of a few answers. The label is in English, for the `text` pipe. */
export interface LedgerEntryOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type LedgerEntryStatus = 'draft' | 'posted' | 'cancelled';

/** In the order things usually go. */
export const LEDGER_ENTRY_STATUSES: readonly LedgerEntryOption<LedgerEntryStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'posted', label: 'Posted', tone: 'success' },
    { value: 'cancelled', label: 'Cancelled', tone: 'danger' },
  ];

export type LedgerEntrySide = 'debit' | 'credit';

export const LEDGER_ENTRY_SIDE_OPTIONS: readonly LedgerEntryOption<LedgerEntrySide>[] =
  [
    { value: 'debit', label: 'Debit', tone: 'primary' },
    { value: 'credit', label: 'Credit', tone: 'neutral' },
  ];

/** How to show an answer: `ledgerEntryOption(LEDGER_ENTRY_STATUSES, ledgerEntry.status)`. */
export function ledgerEntryOption<Value extends string>(
  options: readonly LedgerEntryOption<Value>[],
  value: Value,
): LedgerEntryOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
