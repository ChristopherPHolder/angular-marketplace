/** What a market can choose about this widget. */
export interface ViewFromTheSeatOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VIEW_FROM_THE_SEAT_DEFAULTS: ViewFromTheSeatOptions = {
  title: 'The view from there',
  attribute: 'seat-views',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readViewFromTheSeatOptions(
  options: Partial<ViewFromTheSeatOptions> = {},
): ViewFromTheSeatOptions {
  return { ...VIEW_FROM_THE_SEAT_DEFAULTS, ...options };
}
