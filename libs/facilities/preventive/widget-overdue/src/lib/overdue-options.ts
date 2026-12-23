/** What a market can choose about this widget. */
export interface OverdueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_DEFAULTS: OverdueOptions = {
  title: 'Plans to publish',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueOptions(
  options: Partial<OverdueOptions> = {},
): OverdueOptions {
  const chosen = { ...OVERDUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
