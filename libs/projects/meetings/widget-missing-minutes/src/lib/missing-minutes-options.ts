/** What a market can choose about this widget. */
export interface MissingMinutesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_MINUTES_DEFAULTS: MissingMinutesOptions = {
  title: 'Minutes to finish',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingMinutesOptions(
  options: Partial<MissingMinutesOptions> = {},
): MissingMinutesOptions {
  const chosen = { ...MISSING_MINUTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
