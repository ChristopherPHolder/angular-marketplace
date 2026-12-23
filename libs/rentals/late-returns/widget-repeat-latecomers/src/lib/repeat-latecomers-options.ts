/** What a market can choose about this widget. */
export interface RepeatLatecomersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPEAT_LATECOMERS_DEFAULTS: RepeatLatecomersOptions = {
  title: 'Reminders sent to latecomers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRepeatLatecomersOptions(
  options: Partial<RepeatLatecomersOptions> = {},
): RepeatLatecomersOptions {
  const chosen = { ...REPEAT_LATECOMERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
