/** What a market can choose about this widget. */
export interface UrgentCasesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const URGENT_CASES_DEFAULTS: UrgentCasesOptions = {
  title: 'Urgent cases',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUrgentCasesOptions(
  options: Partial<UrgentCasesOptions> = {},
): UrgentCasesOptions {
  const chosen = { ...URGENT_CASES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
