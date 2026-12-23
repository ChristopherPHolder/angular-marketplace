/** What a market can choose about this widget. */
export interface AverageValueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVERAGE_VALUE_DEFAULTS: AverageValueOptions = {
  title: 'Value by way of delivery',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAverageValueOptions(
  options: Partial<AverageValueOptions> = {},
): AverageValueOptions {
  const chosen = { ...AVERAGE_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
