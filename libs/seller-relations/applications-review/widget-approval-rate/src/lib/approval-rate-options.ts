/** What a market can choose about this widget. */
export interface ApprovalRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const APPROVAL_RATE_DEFAULTS: ApprovalRateOptions = {
  title: 'Approval rate',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readApprovalRateOptions(
  options: Partial<ApprovalRateOptions> = {},
): ApprovalRateOptions {
  return { ...APPROVAL_RATE_DEFAULTS, ...options };
}
