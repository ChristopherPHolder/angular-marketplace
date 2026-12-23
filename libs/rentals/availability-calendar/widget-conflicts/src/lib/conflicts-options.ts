/** What a market can choose about this widget. */
export interface ConflictsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONFLICTS_DEFAULTS: ConflictsOptions = {
  title: 'Requests to sort out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readConflictsOptions(
  options: Partial<ConflictsOptions> = {},
): ConflictsOptions {
  const chosen = { ...CONFLICTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
