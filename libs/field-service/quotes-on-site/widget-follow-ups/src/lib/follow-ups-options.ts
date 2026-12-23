/** What a market can choose about this widget. */
export interface FollowUpsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FOLLOW_UPS_DEFAULTS: FollowUpsOptions = {
  title: 'Follow up',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFollowUpsOptions(
  options: Partial<FollowUpsOptions> = {},
): FollowUpsOptions {
  const chosen = { ...FOLLOW_UPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
