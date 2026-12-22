/**
 * One step. `picture` is the address of a picture, `shows` what one sees on
 * it.
 */
export interface StepOfText {
  readonly title: string;
  readonly text: string;
  readonly picture?: string;
  readonly shows?: string;
}

/** What a market can choose about this widget. */
export interface StepsOptions {
  readonly title: string;
  readonly steps: readonly StepOfText[];
}

export const STEPS_DEFAULTS: StepsOptions = {
  title: 'How it works here',
  steps: [
    {
      title: 'Find it',
      text: 'Search, or look through the categories.',
    },
    {
      title: 'Ask about it',
      text: 'Write to the seller about anything you want to know.',
    },
    {
      title: 'Decide',
      text: 'Take your time. What you save is easy to find again.',
    },
  ],
};

/** Fills the gaps. */
export function readStepsOptions(
  options: Partial<StepsOptions> = {},
): StepsOptions {
  return { ...STEPS_DEFAULTS, ...options };
}
