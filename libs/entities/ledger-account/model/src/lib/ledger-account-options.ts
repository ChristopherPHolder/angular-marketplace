/** One of a few answers. The label is in English, for the `text` pipe. */
export interface LedgerAccountOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type LedgerAccountStatus = 'open' | 'locked' | 'closed';

/** In the order things usually go. */
export const LEDGER_ACCOUNT_STATUSES: readonly LedgerAccountOption<LedgerAccountStatus>[] =
  [
    { value: 'open', label: 'In use', tone: 'success' },
    { value: 'locked', label: 'Locked', tone: 'warning' },
    { value: 'closed', label: 'Closed', tone: 'neutral' },
  ];

export type LedgerAccountKind =
  | 'asset'
  | 'liability'
  | 'equity'
  | 'income'
  | 'expense';

export const LEDGER_ACCOUNT_KIND_OPTIONS: readonly LedgerAccountOption<LedgerAccountKind>[] =
  [
    { value: 'asset', label: 'Owned', tone: 'primary' },
    { value: 'liability', label: 'Owed', tone: 'warning' },
    { value: 'equity', label: 'Capital', tone: 'neutral' },
    { value: 'income', label: 'Income', tone: 'success' },
    { value: 'expense', label: 'Costs', tone: 'danger' },
  ];

/** How to show an answer: `ledgerAccountOption(LEDGER_ACCOUNT_STATUSES, ledgerAccount.status)`. */
export function ledgerAccountOption<Value extends string>(
  options: readonly LedgerAccountOption<Value>[],
  value: Value,
): LedgerAccountOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
