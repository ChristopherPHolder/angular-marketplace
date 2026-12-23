/** What a market can choose about this widget. */
export interface RejectedChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REJECTED_CHANGES_DEFAULTS: RejectedChangesOptions = {
  title: 'Paused approvals',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRejectedChangesOptions(
  options: Partial<RejectedChangesOptions> = {},
): RejectedChangesOptions {
  const chosen = { ...REJECTED_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
