/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SeasonOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SeasonStatus = 'draft' | 'on-sale' | 'ended';

/** In the order things usually go. */
export const SEASON_STATUSES: readonly SeasonOption<SeasonStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'on-sale', label: 'On sale', tone: 'success' },
  { value: 'ended', label: 'No longer sold', tone: 'neutral' },
];

/** How to show an answer: `seasonOption(SEASON_STATUSES, season.status)`. */
export function seasonOption<Value extends string>(
  options: readonly SeasonOption<Value>[],
  value: Value,
): SeasonOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
