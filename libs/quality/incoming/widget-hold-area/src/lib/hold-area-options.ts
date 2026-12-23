/** What a market can choose about this widget. */
export interface HoldAreaOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HOLD_AREA_DEFAULTS: HoldAreaOptions = {
  title: 'Held back',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHoldAreaOptions(
  options: Partial<HoldAreaOptions> = {},
): HoldAreaOptions {
  const chosen = { ...HOLD_AREA_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
