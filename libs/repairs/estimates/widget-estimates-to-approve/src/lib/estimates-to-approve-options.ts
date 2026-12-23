/** What a market can choose about this widget. */
export interface EstimatesToApproveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ESTIMATES_TO_APPROVE_DEFAULTS: EstimatesToApproveOptions = {
  title: 'Estimates to approve',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readEstimatesToApproveOptions(
  options: Partial<EstimatesToApproveOptions> = {},
): EstimatesToApproveOptions {
  const chosen = { ...ESTIMATES_TO_APPROVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
