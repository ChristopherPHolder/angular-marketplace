/** What a market can choose about this widget. */
export interface VisitorsWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VISITORS_WAITING_DEFAULTS: VisitorsWaitingOptions = {
  title: 'Visitors waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVisitorsWaitingOptions(
  options: Partial<VisitorsWaitingOptions> = {},
): VisitorsWaitingOptions {
  const chosen = { ...VISITORS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
