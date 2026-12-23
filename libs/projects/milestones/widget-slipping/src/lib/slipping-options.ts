/** What a market can choose about this widget. */
export interface SlippingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SLIPPING_DEFAULTS: SlippingOptions = {
  title: 'Slipping',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSlippingOptions(
  options: Partial<SlippingOptions> = {},
): SlippingOptions {
  const chosen = { ...SLIPPING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
