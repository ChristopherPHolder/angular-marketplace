/** What a market can choose about this widget. */
export interface ResponseTimeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESPONSE_TIME_DEFAULTS: ResponseTimeOptions = {
  title: 'Contractors by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResponseTimeOptions(
  options: Partial<ResponseTimeOptions> = {},
): ResponseTimeOptions {
  const chosen = { ...RESPONSE_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
