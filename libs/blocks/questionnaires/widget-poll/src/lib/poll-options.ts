/** What a market can choose about this widget. */
export interface PollOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const POLL_DEFAULTS: PollOptions = {
  title: 'Quick question',
  text: 'What should we add next?',
  submit: 'Vote',
  thanks: 'Your vote is in',
};

/** Fills the gaps. */
export function readPollOptions(
  options: Partial<PollOptions> = {},
): PollOptions {
  return { ...POLL_DEFAULTS, ...options };
}
