/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RateCardOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RateCardStatus = 'draft' | 'active' | 'retired';

/** In the order things usually go. */
export const RATE_CARD_STATUSES: readonly RateCardOption<RateCardStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'active', label: 'In use', tone: 'success' },
  { value: 'retired', label: 'Retired', tone: 'neutral' },
];

export type RateCardZone = 'local' | 'national' | 'abroad';

export const RATE_CARD_ZONE_OPTIONS: readonly RateCardOption<RateCardZone>[] = [
  { value: 'local', label: 'Local', tone: 'success' },
  { value: 'national', label: 'National', tone: 'primary' },
  { value: 'abroad', label: 'Abroad', tone: 'warning' },
];

/** How to show an answer: `rateCardOption(RATE_CARD_STATUSES, rateCard.status)`. */
export function rateCardOption<Value extends string>(
  options: readonly RateCardOption<Value>[],
  value: Value,
): RateCardOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
