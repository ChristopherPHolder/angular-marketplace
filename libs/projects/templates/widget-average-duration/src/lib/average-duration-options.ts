/** What a market can choose about this widget. */
export interface AverageDurationOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVERAGE_DURATION_DEFAULTS: AverageDurationOptions = {
  title: 'Projects by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAverageDurationOptions(
  options: Partial<AverageDurationOptions> = {},
): AverageDurationOptions {
  const chosen = { ...AVERAGE_DURATION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
