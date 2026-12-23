/** What a market can choose about this widget. */
export interface StepGuideOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STEP_GUIDE_DEFAULTS: StepGuideOptions = {
  title: 'Getting started',
  attribute: 'setup-steps',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStepGuideOptions(
  options: Partial<StepGuideOptions> = {},
): StepGuideOptions {
  return { ...STEP_GUIDE_DEFAULTS, ...options };
}
