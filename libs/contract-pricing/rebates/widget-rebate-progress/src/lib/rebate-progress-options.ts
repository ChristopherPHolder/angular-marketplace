/** What a market can choose about this widget. */
export interface RebateProgressOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REBATE_PROGRESS_DEFAULTS: RebateProgressOptions = {
  title: 'Towards the rebate',
  target: 250000,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRebateProgressOptions(
  options: Partial<RebateProgressOptions> = {},
): RebateProgressOptions {
  const chosen = { ...REBATE_PROGRESS_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(2500000, Math.max(1, chosen.target)),
  };
}
