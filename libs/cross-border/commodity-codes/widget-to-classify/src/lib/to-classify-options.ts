/** What a market can choose about this widget. */
export interface ToClassifyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TO_CLASSIFY_DEFAULTS: ToClassifyOptions = {
  title: 'To classify',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readToClassifyOptions(
  options: Partial<ToClassifyOptions> = {},
): ToClassifyOptions {
  const chosen = { ...TO_CLASSIFY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
