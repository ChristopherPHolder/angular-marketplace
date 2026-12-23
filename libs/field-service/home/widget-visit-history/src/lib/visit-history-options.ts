/** What a market can choose about this widget. */
export interface VisitHistoryOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VISIT_HISTORY_DEFAULTS: VisitHistoryOptions = {
  title: 'Visit history',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVisitHistoryOptions(
  options: Partial<VisitHistoryOptions> = {},
): VisitHistoryOptions {
  const chosen = { ...VISIT_HISTORY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
