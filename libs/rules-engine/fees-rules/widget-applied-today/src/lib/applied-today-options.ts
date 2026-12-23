/** What a market can choose about this widget. */
export interface AppliedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const APPLIED_TODAY_DEFAULTS: AppliedTodayOptions = {
  title: 'Fees in use',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAppliedTodayOptions(
  options: Partial<AppliedTodayOptions> = {},
): AppliedTodayOptions {
  const chosen = { ...APPLIED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
