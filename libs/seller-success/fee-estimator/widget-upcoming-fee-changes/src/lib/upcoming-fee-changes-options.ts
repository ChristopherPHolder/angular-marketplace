/** One line in the studio. */
export interface UpcomingFeeChangesTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface UpcomingFeeChangesOptions {
  readonly title: string;
  readonly topics: readonly UpcomingFeeChangesTopic[];
}

export const UPCOMING_FEE_CHANGES_DEFAULTS: UpcomingFeeChangesOptions = {
  title: 'Fees that change',
  topics: [
    {
      title: 'Auctions',
      text: 'The fee drops by one point.',
    },
    {
      title: 'Featured listings',
      text: 'A flat fee replaces the share.',
    },
    {
      title: 'Small sales',
      text: 'No fee below ten.',
    },
  ],
};

/** Fills the gaps. */
export function readUpcomingFeeChangesOptions(
  options: Partial<UpcomingFeeChangesOptions> = {},
): UpcomingFeeChangesOptions {
  return { ...UPCOMING_FEE_CHANGES_DEFAULTS, ...options };
}
