/** What a market can choose about this widget. */
export interface DurationAccuracyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DURATION_ACCURACY_DEFAULTS: DurationAccuracyOptions = {
  title: 'Services by period',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDurationAccuracyOptions(
  options: Partial<DurationAccuracyOptions> = {},
): DurationAccuracyOptions {
  const chosen = { ...DURATION_ACCURACY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
