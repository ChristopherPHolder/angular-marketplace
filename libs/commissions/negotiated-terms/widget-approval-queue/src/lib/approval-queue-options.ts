/** What a market can choose about this widget. */
export interface ApprovalQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const APPROVAL_QUEUE_DEFAULTS: ApprovalQueueOptions = {
  title: 'Waiting for approval',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readApprovalQueueOptions(
  options: Partial<ApprovalQueueOptions> = {},
): ApprovalQueueOptions {
  const chosen = { ...APPROVAL_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
