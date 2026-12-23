/** What a market can choose about this widget. */
export interface RepeatWarningsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPEAT_WARNINGS_DEFAULTS: RepeatWarningsOptions = {
  title: 'Repeat warnings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRepeatWarningsOptions(
  options: Partial<RepeatWarningsOptions> = {},
): RepeatWarningsOptions {
  const chosen = { ...REPEAT_WARNINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
