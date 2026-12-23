/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RepairOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RepairStatus =
  | 'received'
  | 'diagnosed'
  | 'working'
  | 'ready'
  | 'returned'
  | 'cancelled';

/** In the order things usually go. */
export const REPAIR_STATUSES: readonly RepairOption<RepairStatus>[] = [
  { value: 'received', label: 'Received', tone: 'neutral' },
  { value: 'diagnosed', label: 'Waiting for a yes', tone: 'warning' },
  { value: 'working', label: 'In work', tone: 'primary' },
  { value: 'ready', label: 'Ready to collect', tone: 'success' },
  { value: 'returned', label: 'Returned', tone: 'neutral' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

/** How to show an answer: `repairOption(REPAIR_STATUSES, repair.status)`. */
export function repairOption<Value extends string>(
  options: readonly RepairOption<Value>[],
  value: Value,
): RepairOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
