/** What a market can choose about this widget. */
export interface PendingRequestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_REQUESTS_DEFAULTS: PendingRequestsOptions = {
  title: 'Pending requests',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingRequestsOptions(
  options: Partial<PendingRequestsOptions> = {},
): PendingRequestsOptions {
  const chosen = { ...PENDING_REQUESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
