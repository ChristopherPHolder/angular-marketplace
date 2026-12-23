/** One line in the studio. */
export interface AppealStatusStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface AppealStatusOptions {
  readonly title: string;
  readonly steps: readonly AppealStatusStep[];
}

export const APPEAL_STATUS_DEFAULTS: AppealStatusOptions = {
  title: 'How an appeal goes',
  steps: [
    {
      title: 'You appeal',
      text: 'Say why, with proof.',
    },
    {
      title: 'We look',
      text: 'Within three working days.',
    },
    {
      title: 'You hear',
      text: 'The decision and the reason.',
    },
  ],
};

/** Fills the gaps. */
export function readAppealStatusOptions(
  options: Partial<AppealStatusOptions> = {},
): AppealStatusOptions {
  return { ...APPEAL_STATUS_DEFAULTS, ...options };
}
