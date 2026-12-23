/** What a market can choose about this widget. */
export interface SocialFeedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SOCIAL_FEED_DEFAULTS: SocialFeedOptions = {
  title: 'From the community',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSocialFeedOptions(
  options: Partial<SocialFeedOptions> = {},
): SocialFeedOptions {
  const chosen = { ...SOCIAL_FEED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
