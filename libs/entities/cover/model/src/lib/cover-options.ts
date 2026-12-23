/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CoverOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CoverStatus = 'quoted' | 'active' | 'expired' | 'cancelled';

/** In the order things usually go. */
export const COVER_STATUSES: readonly CoverOption<CoverStatus>[] = [
  { value: 'quoted', label: 'Offered', tone: 'neutral' },
  { value: 'active', label: 'Covered', tone: 'success' },
  { value: 'expired', label: 'Ran out', tone: 'warning' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

/** How to show an answer: `coverOption(COVER_STATUSES, cover.status)`. */
export function coverOption<Value extends string>(
  options: readonly CoverOption<Value>[],
  value: Value,
): CoverOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
