/** What a market can choose about this widget. */
export interface RequestsToApproveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REQUESTS_TO_APPROVE_DEFAULTS: RequestsToApproveOptions = {
  title: 'Waiting for your approval',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRequestsToApproveOptions(
  options: Partial<RequestsToApproveOptions> = {},
): RequestsToApproveOptions {
  const chosen = { ...REQUESTS_TO_APPROVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
