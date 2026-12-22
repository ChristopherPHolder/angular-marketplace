/** One line in the studio. */
export interface TrustStripTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface TrustStripOptions {
  readonly title: string;
  readonly topics: readonly TrustStripTopic[];
}

export const TRUST_STRIP_DEFAULTS: TrustStripOptions = {
  title: 'Good to know before you buy',
  topics: [
    {
      title: 'Your money is safe',
      text: 'We keep the payment until you have what you ordered.',
    },
    {
      title: 'Thirty days to return',
      text: 'Send it back when it isn’t what you expected.',
    },
    {
      title: 'Sellers we know',
      text: 'Everybody who sells here has shown us who they are.',
    },
    {
      title: 'Somebody answers',
      text: 'Seven days a week, usually within the hour.',
    },
  ],
};

/** Fills the gaps. */
export function readTrustStripOptions(
  options: Partial<TrustStripOptions> = {},
): TrustStripOptions {
  return { ...TRUST_STRIP_DEFAULTS, ...options };
}
