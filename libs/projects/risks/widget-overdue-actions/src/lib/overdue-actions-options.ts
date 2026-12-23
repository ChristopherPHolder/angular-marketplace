/** What a market can choose about this widget. */
export interface OverdueActionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_ACTIONS_DEFAULTS: OverdueActionsOptions = {
  title: 'Actions past due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueActionsOptions(
  options: Partial<OverdueActionsOptions> = {},
): OverdueActionsOptions {
  const chosen = { ...OVERDUE_ACTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
