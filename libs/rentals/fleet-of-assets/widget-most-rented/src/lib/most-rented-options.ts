/** What a market can choose about this widget. */
export interface MostRentedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MOST_RENTED_DEFAULTS: MostRentedOptions = {
  title: 'What the fleet is made of',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMostRentedOptions(
  options: Partial<MostRentedOptions> = {},
): MostRentedOptions {
  const chosen = { ...MOST_RENTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
