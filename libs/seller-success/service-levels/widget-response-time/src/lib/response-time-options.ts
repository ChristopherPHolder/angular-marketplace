/** What a market can choose about this widget. */
export interface ResponseTimeOptions {
  readonly title: string;
  readonly hours: number;
  readonly messages: number;
}

export const RESPONSE_TIME_DEFAULTS: ResponseTimeOptions = {
  title: 'Time to answer',
  hours: 12,
  messages: 30,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResponseTimeOptions(
  options: Partial<ResponseTimeOptions> = {},
): ResponseTimeOptions {
  const chosen = { ...RESPONSE_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    hours: Math.min(96, Math.max(1, chosen.hours)),
    messages: Math.min(500, Math.max(1, chosen.messages)),
  };
}
