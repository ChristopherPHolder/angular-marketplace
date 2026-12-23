/** What a market can choose about this widget. */
export interface OverUsedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVER_USED_DEFAULTS: OverUsedOptions = {
  title: 'Heaviest users',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverUsedOptions(
  options: Partial<OverUsedOptions> = {},
): OverUsedOptions {
  const chosen = { ...OVER_USED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
