/** What a market can choose about this widget. */
export interface OverridesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERRIDES_DEFAULTS: OverridesOptions = {
  title: 'Forecasts by group',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverridesOptions(
  options: Partial<OverridesOptions> = {},
): OverridesOptions {
  const chosen = { ...OVERRIDES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
