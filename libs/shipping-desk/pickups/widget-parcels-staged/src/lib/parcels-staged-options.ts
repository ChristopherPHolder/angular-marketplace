/** What a market can choose about this widget. */
export interface ParcelsStagedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARCELS_STAGED_DEFAULTS: ParcelsStagedOptions = {
  title: 'Staged parcels',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readParcelsStagedOptions(
  options: Partial<ParcelsStagedOptions> = {},
): ParcelsStagedOptions {
  const chosen = { ...PARCELS_STAGED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
