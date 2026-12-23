/** What a market can choose about this widget. */
export interface CommittedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMMITTED_DEFAULTS: CommittedOptions = {
  title: 'Committed by period',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCommittedOptions(
  options: Partial<CommittedOptions> = {},
): CommittedOptions {
  const chosen = { ...COMMITTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
