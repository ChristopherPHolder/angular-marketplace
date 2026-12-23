/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ShiftOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ShiftStatus =
  | 'open'
  | 'planned'
  | 'confirmed'
  | 'offered'
  | 'done'
  | 'cancelled';

/** In the order things usually go. */
export const SHIFT_STATUSES: readonly ShiftOption<ShiftStatus>[] = [
  { value: 'open', label: 'Nobody yet', tone: 'warning' },
  { value: 'planned', label: 'Planned', tone: 'primary' },
  { value: 'confirmed', label: 'Confirmed', tone: 'success' },
  { value: 'offered', label: 'To swap', tone: 'warning' },
  { value: 'done', label: 'Done', tone: 'neutral' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type ShiftTeam = 'counter' | 'entrance' | 'stage' | 'service' | 'office';

export const SHIFT_TEAM_OPTIONS: readonly ShiftOption<ShiftTeam>[] = [
  { value: 'counter', label: 'Counter', tone: 'primary' },
  { value: 'entrance', label: 'Entrance', tone: 'success' },
  { value: 'stage', label: 'Stage', tone: 'warning' },
  { value: 'service', label: 'Food and drinks', tone: 'neutral' },
  { value: 'office', label: 'Office', tone: 'neutral' },
];

/** How to show an answer: `shiftOption(SHIFT_STATUSES, shift.status)`. */
export function shiftOption<Value extends string>(
  options: readonly ShiftOption<Value>[],
  value: Value,
): ShiftOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
