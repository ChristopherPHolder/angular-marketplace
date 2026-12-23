/** What a market can choose about this widget. */
export interface VisitorsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VISITORS_TODAY_DEFAULTS: VisitorsTodayOptions = {
  title: 'Holders today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVisitorsTodayOptions(
  options: Partial<VisitorsTodayOptions> = {},
): VisitorsTodayOptions {
  const chosen = { ...VISITORS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
