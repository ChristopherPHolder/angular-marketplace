/** What a market can choose about this widget. */
export interface UseTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const USE_TODAY_DEFAULTS: UseTodayOptions = {
  title: 'Use today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUseTodayOptions(
  options: Partial<UseTodayOptions> = {},
): UseTodayOptions {
  const chosen = { ...USE_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
