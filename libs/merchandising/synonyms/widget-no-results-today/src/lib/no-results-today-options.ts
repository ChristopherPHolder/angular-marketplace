/** What a market can choose about this widget. */
export interface NoResultsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NO_RESULTS_TODAY_DEFAULTS: NoResultsTodayOptions = {
  title: 'Searches that found nothing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNoResultsTodayOptions(
  options: Partial<NoResultsTodayOptions> = {},
): NoResultsTodayOptions {
  const chosen = { ...NO_RESULTS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
