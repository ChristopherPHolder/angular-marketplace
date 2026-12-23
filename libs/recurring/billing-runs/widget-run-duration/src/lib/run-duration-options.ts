/** One line in the studio. */
export interface RunDurationStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface RunDurationOptions {
  readonly title: string;
  readonly steps: readonly RunDurationStep[];
}

export const RUN_DURATION_DEFAULTS: RunDurationOptions = {
  title: 'What a billing run does',
  steps: [
    {
      title: 'Collect',
      text: 'Subscriptions that are due.',
    },
    {
      title: 'Calculate',
      text: 'Price, usage and tax.',
    },
    {
      title: 'Send',
      text: 'The bill to the payer.',
    },
    {
      title: 'Take payment',
      text: 'On the day it is due.',
    },
  ],
};

/** Fills the gaps. */
export function readRunDurationOptions(
  options: Partial<RunDurationOptions> = {},
): RunDurationOptions {
  return { ...RUN_DURATION_DEFAULTS, ...options };
}
