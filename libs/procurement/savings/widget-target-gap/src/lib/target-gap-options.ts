/** What a market can choose about this widget. */
export interface TargetGapOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TARGET_GAP_DEFAULTS: TargetGapOptions = {
  title: 'Gap to the target',
  target: 1000,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTargetGapOptions(
  options: Partial<TargetGapOptions> = {},
): TargetGapOptions {
  const chosen = { ...TARGET_GAP_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(10000, Math.max(1, chosen.target)),
  };
}
