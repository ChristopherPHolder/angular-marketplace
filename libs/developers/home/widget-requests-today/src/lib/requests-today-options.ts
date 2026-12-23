/** What a market can choose about this widget. */
export interface RequestsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REQUESTS_TODAY_DEFAULTS: RequestsTodayOptions = {
  title: 'Latest requests',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRequestsTodayOptions(
  options: Partial<RequestsTodayOptions> = {},
): RequestsTodayOptions {
  const chosen = { ...REQUESTS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
