/** What a market can choose about this widget. */
export interface OverdueTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_TOTAL_DEFAULTS: OverdueTotalOptions = {
  title: 'Bills by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueTotalOptions(
  options: Partial<OverdueTotalOptions> = {},
): OverdueTotalOptions {
  const chosen = { ...OVERDUE_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
