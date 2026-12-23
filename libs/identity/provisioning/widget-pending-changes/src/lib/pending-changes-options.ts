/** What a market can choose about this widget. */
export interface PendingChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_CHANGES_DEFAULTS: PendingChangesOptions = {
  title: 'Pending changes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingChangesOptions(
  options: Partial<PendingChangesOptions> = {},
): PendingChangesOptions {
  const chosen = { ...PENDING_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
