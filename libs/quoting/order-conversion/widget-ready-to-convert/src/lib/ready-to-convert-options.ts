/** What a market can choose about this widget. */
export interface ReadyToConvertOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const READY_TO_CONVERT_DEFAULTS: ReadyToConvertOptions = {
  title: 'Ready to order',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReadyToConvertOptions(
  options: Partial<ReadyToConvertOptions> = {},
): ReadyToConvertOptions {
  const chosen = { ...READY_TO_CONVERT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
