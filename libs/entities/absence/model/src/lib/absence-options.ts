/** One of a few answers. The label is in English, for the `text` pipe. */
export interface AbsenceOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type AbsenceStatus = 'asked' | 'approved' | 'declined' | 'withdrawn';

/** In the order things usually go. */
export const ABSENCE_STATUSES: readonly AbsenceOption<AbsenceStatus>[] = [
  { value: 'asked', label: 'Asked for', tone: 'warning' },
  { value: 'approved', label: 'Approved', tone: 'success' },
  { value: 'declined', label: 'Declined', tone: 'danger' },
  { value: 'withdrawn', label: 'Withdrawn', tone: 'neutral' },
];

export type AbsenceKind =
  | 'holiday'
  | 'sick'
  | 'training'
  | 'parental'
  | 'unpaid';

export const ABSENCE_KIND_OPTIONS: readonly AbsenceOption<AbsenceKind>[] = [
  { value: 'holiday', label: 'Holiday', tone: 'success' },
  { value: 'sick', label: 'Sick', tone: 'warning' },
  { value: 'training', label: 'Training', tone: 'primary' },
  { value: 'parental', label: 'Parental leave', tone: 'neutral' },
  { value: 'unpaid', label: 'Unpaid', tone: 'neutral' },
];

/** How to show an answer: `absenceOption(ABSENCE_STATUSES, absence.status)`. */
export function absenceOption<Value extends string>(
  options: readonly AbsenceOption<Value>[],
  value: Value,
): AbsenceOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
