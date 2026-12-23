/** What a market can choose about this widget. */
export interface ToInspectOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TO_INSPECT_DEFAULTS: ToInspectOptions = {
  title: 'To inspect',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readToInspectOptions(
  options: Partial<ToInspectOptions> = {},
): ToInspectOptions {
  const chosen = { ...TO_INSPECT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
