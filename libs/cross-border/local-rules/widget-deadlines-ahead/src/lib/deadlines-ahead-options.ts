/** What a market can choose about this widget. */
export interface DeadlinesAheadOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEADLINES_AHEAD_DEFAULTS: DeadlinesAheadOptions = {
  title: 'Next deadline',
  link: 'Open the rule',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDeadlinesAheadOptions(
  options: Partial<DeadlinesAheadOptions> = {},
): DeadlinesAheadOptions {
  return { ...DEADLINES_AHEAD_DEFAULTS, ...options };
}
