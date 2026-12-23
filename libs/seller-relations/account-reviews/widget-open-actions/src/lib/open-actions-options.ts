/** What a market can choose about this widget. */
export interface OpenActionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_ACTIONS_DEFAULTS: OpenActionsOptions = {
  title: 'Open actions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenActionsOptions(
  options: Partial<OpenActionsOptions> = {},
): OpenActionsOptions {
  const chosen = { ...OPEN_ACTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
