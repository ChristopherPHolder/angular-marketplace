/** What a market can choose about this widget. */
export interface OverduePremiumsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_PREMIUMS_DEFAULTS: OverduePremiumsOptions = {
  title: 'Overdue premiums',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverduePremiumsOptions(
  options: Partial<OverduePremiumsOptions> = {},
): OverduePremiumsOptions {
  const chosen = { ...OVERDUE_PREMIUMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
