/** What a market can choose about this widget. */
export interface UnpaidVisitsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPAID_VISITS_DEFAULTS: UnpaidVisitsOptions = {
  title: 'Unpaid visits',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpaidVisitsOptions(
  options: Partial<UnpaidVisitsOptions> = {},
): UnpaidVisitsOptions {
  const chosen = { ...UNPAID_VISITS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
