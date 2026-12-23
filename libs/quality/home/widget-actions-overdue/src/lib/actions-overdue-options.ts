/** What a market can choose about this widget. */
export interface ActionsOverdueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIONS_OVERDUE_DEFAULTS: ActionsOverdueOptions = {
  title: 'Actions overdue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readActionsOverdueOptions(
  options: Partial<ActionsOverdueOptions> = {},
): ActionsOverdueOptions {
  const chosen = { ...ACTIONS_OVERDUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
