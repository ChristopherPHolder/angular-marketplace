/** What a market can choose about this widget. */
export interface OverdueRentalsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_RENTALS_DEFAULTS: OverdueRentalsOptions = {
  title: 'Overdue rentals',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueRentalsOptions(
  options: Partial<OverdueRentalsOptions> = {},
): OverdueRentalsOptions {
  const chosen = { ...OVERDUE_RENTALS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
