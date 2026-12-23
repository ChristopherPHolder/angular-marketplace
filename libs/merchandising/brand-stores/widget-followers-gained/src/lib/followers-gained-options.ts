/** What a market can choose about this widget. */
export interface FollowersGainedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FOLLOWERS_GAINED_DEFAULTS: FollowersGainedOptions = {
  title: 'Published brand pages',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readFollowersGainedOptions(
  options: Partial<FollowersGainedOptions> = {},
): FollowersGainedOptions {
  return { ...FOLLOWERS_GAINED_DEFAULTS, ...options };
}
