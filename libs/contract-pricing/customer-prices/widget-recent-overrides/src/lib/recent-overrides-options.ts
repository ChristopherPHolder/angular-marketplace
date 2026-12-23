/** What a market can choose about this widget. */
export interface RecentOverridesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENT_OVERRIDES_DEFAULTS: RecentOverridesOptions = {
  title: 'Recently set up',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentOverridesOptions(
  options: Partial<RecentOverridesOptions> = {},
): RecentOverridesOptions {
  const chosen = { ...RECENT_OVERRIDES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
