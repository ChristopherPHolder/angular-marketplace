/** What a market can choose about this widget. */
export interface OverdueTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_TODAY_DEFAULTS: OverdueTodayOptions = {
  title: 'Late today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueTodayOptions(
  options: Partial<OverdueTodayOptions> = {},
): OverdueTodayOptions {
  const chosen = { ...OVERDUE_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
