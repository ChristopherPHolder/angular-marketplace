/** What a market can choose about this widget. */
export interface AvoidableSplitsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVOIDABLE_SPLITS_DEFAULTS: AvoidableSplitsOptions = {
  title: 'Splits to avoid',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAvoidableSplitsOptions(
  options: Partial<AvoidableSplitsOptions> = {},
): AvoidableSplitsOptions {
  const chosen = { ...AVOIDABLE_SPLITS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
