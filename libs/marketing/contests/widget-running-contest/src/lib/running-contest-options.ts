/** What a market can choose about this widget. */
export interface RunningContestOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_CONTEST_DEFAULTS: RunningContestOptions = {
  title: 'Contest ends in',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRunningContestOptions(
  options: Partial<RunningContestOptions> = {},
): RunningContestOptions {
  return { ...RUNNING_CONTEST_DEFAULTS, ...options };
}
