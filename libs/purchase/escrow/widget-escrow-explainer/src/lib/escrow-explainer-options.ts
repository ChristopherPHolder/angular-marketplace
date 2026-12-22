/** One line in the studio. */
export interface EscrowExplainerStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface EscrowExplainerOptions {
  readonly title: string;
  readonly steps: readonly EscrowExplainerStep[];
}

export const ESCROW_EXPLAINER_DEFAULTS: EscrowExplainerOptions = {
  title: 'We keep your money until all is well',
  steps: [
    {
      title: 'You pay us',
      text: 'Not the seller. They see that the money is there, and send it.',
    },
    {
      title: 'You have a look',
      text: 'You have three days once it is with you. Tell us when something is wrong.',
    },
    {
      title: 'The seller gets paid',
      text: 'When you say all is well, or when the three days are over.',
    },
  ],
};

/** Fills the gaps. */
export function readEscrowExplainerOptions(
  options: Partial<EscrowExplainerOptions> = {},
): EscrowExplainerOptions {
  return { ...ESCROW_EXPLAINER_DEFAULTS, ...options };
}
