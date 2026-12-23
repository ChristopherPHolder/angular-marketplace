/** What a market can choose about this widget. */
export interface SeatMapOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SEAT_MAP_DEFAULTS: SeatMapOptions = {
  title: 'Where do you sit?',
  attribute: 'seat-blocks',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSeatMapOptions(
  options: Partial<SeatMapOptions> = {},
): SeatMapOptions {
  return { ...SEAT_MAP_DEFAULTS, ...options };
}
