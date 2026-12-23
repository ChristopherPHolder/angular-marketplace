/** What a market can choose about this widget. */
export interface ParcelsPerOrderOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARCELS_PER_ORDER_DEFAULTS: ParcelsPerOrderOptions = {
  title: 'Parcels per order',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readParcelsPerOrderOptions(
  options: Partial<ParcelsPerOrderOptions> = {},
): ParcelsPerOrderOptions {
  const chosen = { ...PARCELS_PER_ORDER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
