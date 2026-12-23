/** What a market can choose about this widget. */
export interface ChecklistsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHECKLISTS_DEFAULTS: ChecklistsOptions = {
  title: 'Checklists',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChecklistsOptions(
  options: Partial<ChecklistsOptions> = {},
): ChecklistsOptions {
  const chosen = { ...CHECKLISTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
