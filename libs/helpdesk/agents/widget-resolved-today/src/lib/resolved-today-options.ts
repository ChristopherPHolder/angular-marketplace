/** What a market can choose about this widget. */
export interface ResolvedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESOLVED_TODAY_DEFAULTS: ResolvedTodayOptions = {
  title: 'Answers in numbers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResolvedTodayOptions(
  options: Partial<ResolvedTodayOptions> = {},
): ResolvedTodayOptions {
  const chosen = { ...RESOLVED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
