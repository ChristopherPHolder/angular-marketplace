/** What a market can choose about this widget. */
export interface ArrivingTodayOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ARRIVING_TODAY_DEFAULTS: ArrivingTodayOptions = {
  title: 'Next arrival',
  link: 'Open the parcel',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readArrivingTodayOptions(
  options: Partial<ArrivingTodayOptions> = {},
): ArrivingTodayOptions {
  return { ...ARRIVING_TODAY_DEFAULTS, ...options };
}
