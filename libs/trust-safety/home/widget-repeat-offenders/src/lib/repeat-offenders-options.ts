/** What a market can choose about this widget. */
export interface RepeatOffendersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPEAT_OFFENDERS_DEFAULTS: RepeatOffendersOptions = {
  title: 'Repeat offenders',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRepeatOffendersOptions(
  options: Partial<RepeatOffendersOptions> = {},
): RepeatOffendersOptions {
  const chosen = { ...REPEAT_OFFENDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
