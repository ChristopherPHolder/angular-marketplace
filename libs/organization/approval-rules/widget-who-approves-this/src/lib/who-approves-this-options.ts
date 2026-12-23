/** One line in the studio. */
export interface WhoApprovesThisStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface WhoApprovesThisOptions {
  readonly title: string;
  readonly steps: readonly WhoApprovesThisStep[];
}

export const WHO_APPROVES_THIS_DEFAULTS: WhoApprovesThisOptions = {
  title: 'Who approves what',
  steps: [
    {
      title: 'Below the limit',
      text: 'The buyer decides alone.',
    },
    {
      title: 'Above the limit',
      text: 'The unit’s approver is asked.',
    },
    {
      title: 'Large amounts',
      text: 'A second signature is needed.',
    },
  ],
};

/** Fills the gaps. */
export function readWhoApprovesThisOptions(
  options: Partial<WhoApprovesThisOptions> = {},
): WhoApprovesThisOptions {
  return { ...WHO_APPROVES_THIS_DEFAULTS, ...options };
}
