/** One line in the studio. */
export interface SetupStepsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface SetupStepsOptions {
  readonly title: string;
  readonly rows: readonly SetupStepsThing[];
}

export const SETUP_STEPS_DEFAULTS: SetupStepsOptions = {
  title: 'Set up your company',
  rows: [
    {
      name: 'Add your units',
      text: 'So orders land in the right place',
    },
    {
      name: 'Invite your colleagues',
      text: 'Each with a role',
    },
    {
      name: 'Set approval rules',
      text: 'Before the first large order',
    },
    {
      name: 'Choose payment terms',
      text: 'With your account manager',
    },
  ],
};

/** Fills the gaps. */
export function readSetupStepsOptions(
  options: Partial<SetupStepsOptions> = {},
): SetupStepsOptions {
  return { ...SETUP_STEPS_DEFAULTS, ...options };
}
