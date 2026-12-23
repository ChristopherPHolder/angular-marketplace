/** What a market can choose about this widget. */
export interface ClockRunningOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLOCK_RUNNING_DEFAULTS: ClockRunningOptions = {
  title: 'Clock running',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readClockRunningOptions(
  options: Partial<ClockRunningOptions> = {},
): ClockRunningOptions {
  return { ...CLOCK_RUNNING_DEFAULTS, ...options };
}
