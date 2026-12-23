/** One line in the studio. */
export interface ApprovalTimeStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ApprovalTimeOptions {
  readonly title: string;
  readonly steps: readonly ApprovalTimeStep[];
}

export const APPROVAL_TIME_DEFAULTS: ApprovalTimeOptions = {
  title: 'How long an approval takes',
  steps: [
    {
      title: 'It arrives',
      text: 'The same day it is looked at.',
    },
    {
      title: 'Margin is checked',
      text: 'Within one working day.',
    },
    {
      title: 'Sign-off',
      text: 'Large deals need the head of sales.',
    },
  ],
};

/** Fills the gaps. */
export function readApprovalTimeOptions(
  options: Partial<ApprovalTimeOptions> = {},
): ApprovalTimeOptions {
  return { ...APPROVAL_TIME_DEFAULTS, ...options };
}
