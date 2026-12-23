/** What a market can choose about this widget. */
export interface ReferralsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REFERRALS_DEFAULTS: ReferralsOptions = {
  title: 'Referred quotes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReferralsOptions(
  options: Partial<ReferralsOptions> = {},
): ReferralsOptions {
  const chosen = { ...REFERRALS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
