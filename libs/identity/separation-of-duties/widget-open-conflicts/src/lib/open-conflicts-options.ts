/** What a market can choose about this widget. */
export interface OpenConflictsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_CONFLICTS_DEFAULTS: OpenConflictsOptions = {
  title: 'Open conflicts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenConflictsOptions(
  options: Partial<OpenConflictsOptions> = {},
): OpenConflictsOptions {
  const chosen = { ...OPEN_CONFLICTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
