/** What a market can choose about this widget. */
export interface ClockInOptions {
  readonly title: string;
  readonly text: string;
}

export const CLOCK_IN_DEFAULTS: ClockInOptions = {
  title: 'Open my hours',
  text: 'Clock in when you start, and clock out when you leave.',
};

/** Fills the gaps. */
export function readClockInOptions(
  options: Partial<ClockInOptions> = {},
): ClockInOptions {
  return { ...CLOCK_IN_DEFAULTS, ...options };
}
