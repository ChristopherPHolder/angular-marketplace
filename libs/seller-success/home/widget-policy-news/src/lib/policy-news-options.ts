/** One line in the studio. */
export interface PolicyNewsTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface PolicyNewsOptions {
  readonly title: string;
  readonly topics: readonly PolicyNewsTopic[];
}

export const POLICY_NEWS_DEFAULTS: PolicyNewsOptions = {
  title: 'What changed in the rules',
  topics: [
    {
      title: 'Shipping times',
      text: 'Orders ship within two days from now on.',
    },
    {
      title: 'Returns',
      text: 'The window for returns is now thirty days.',
    },
    {
      title: 'Fees',
      text: 'The fee for auctions went down.',
    },
  ],
};

/** Fills the gaps. */
export function readPolicyNewsOptions(
  options: Partial<PolicyNewsOptions> = {},
): PolicyNewsOptions {
  return { ...POLICY_NEWS_DEFAULTS, ...options };
}
