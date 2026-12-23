/** What a market can choose about this widget. */
export interface CommitmentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMMITMENTS_DEFAULTS: CommitmentsOptions = {
  title: 'Committed by team',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCommitmentsOptions(
  options: Partial<CommitmentsOptions> = {},
): CommitmentsOptions {
  const chosen = { ...COMMITMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
