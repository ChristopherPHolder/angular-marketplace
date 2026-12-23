/** What a market can choose about this widget. */
export interface UpcomingBonusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UPCOMING_BONUS_DEFAULTS: UpcomingBonusOptions = {
  title: 'Coming bonuses',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUpcomingBonusOptions(
  options: Partial<UpcomingBonusOptions> = {},
): UpcomingBonusOptions {
  const chosen = { ...UPCOMING_BONUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
