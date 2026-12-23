/** What a market can choose about this widget. */
export interface RequestsWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REQUESTS_WAITING_DEFAULTS: RequestsWaitingOptions = {
  title: 'Requests waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRequestsWaitingOptions(
  options: Partial<RequestsWaitingOptions> = {},
): RequestsWaitingOptions {
  const chosen = { ...REQUESTS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
