/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ContractOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ContractStatus =
  | 'draft'
  | 'review'
  | 'signed'
  | 'ended'
  | 'cancelled';

/** In the order things usually go. */
export const CONTRACT_STATUSES: readonly ContractOption<ContractStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'Being agreed', tone: 'warning' },
  { value: 'signed', label: 'Signed', tone: 'success' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type ContractKind = 'supply' | 'service' | 'sales' | 'lease';

export const CONTRACT_KIND_OPTIONS: readonly ContractOption<ContractKind>[] = [
  { value: 'supply', label: 'Supply', tone: 'primary' },
  { value: 'service', label: 'Service', tone: 'neutral' },
  { value: 'sales', label: 'Sales', tone: 'success' },
  { value: 'lease', label: 'Lease', tone: 'neutral' },
];

/** How to show an answer: `contractOption(CONTRACT_STATUSES, contract.status)`. */
export function contractOption<Value extends string>(
  options: readonly ContractOption<Value>[],
  value: Value,
): ContractOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
