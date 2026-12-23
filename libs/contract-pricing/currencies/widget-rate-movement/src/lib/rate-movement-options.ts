/** What a market can choose about this widget. */
export interface RateMovementOptions {
  readonly title: string;
  readonly price: number;
  readonly change: number;
}

export const RATE_MOVEMENT_DEFAULTS: RateMovementOptions = {
  title: 'What a rate change does',
  price: 100,
  change: 3,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRateMovementOptions(
  options: Partial<RateMovementOptions> = {},
): RateMovementOptions {
  const chosen = { ...RATE_MOVEMENT_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(100000, Math.max(1, chosen.price)),
    change: Math.min(20, Math.max(-20, chosen.change)),
  };
}
