/** What a market can choose about this widget. */
export interface TravelTimeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRAVEL_TIME_DEFAULTS: TravelTimeOptions = {
  title: 'Distance by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTravelTimeOptions(
  options: Partial<TravelTimeOptions> = {},
): TravelTimeOptions {
  const chosen = { ...TRAVEL_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
