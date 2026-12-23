/** What a market can choose about this widget. */
export interface RequestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REQUESTS_DEFAULTS: RequestsOptions = {
  title: 'Repair guides requested',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRequestsOptions(
  options: Partial<RequestsOptions> = {},
): RequestsOptions {
  const chosen = { ...REQUESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
