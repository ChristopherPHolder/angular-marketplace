/** What a market can choose about this widget. */
export interface SpikingItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPIKING_ITEMS_DEFAULTS: SpikingItemsOptions = {
  title: 'Items to watch',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSpikingItemsOptions(
  options: Partial<SpikingItemsOptions> = {},
): SpikingItemsOptions {
  const chosen = { ...SPIKING_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
