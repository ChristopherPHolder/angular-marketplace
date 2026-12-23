/** What a market can choose about this widget. */
export interface LaggingConsumersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAGGING_CONSUMERS_DEFAULTS: LaggingConsumersOptions = {
  title: 'Lagging consumers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLaggingConsumersOptions(
  options: Partial<LaggingConsumersOptions> = {},
): LaggingConsumersOptions {
  const chosen = { ...LAGGING_CONSUMERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
