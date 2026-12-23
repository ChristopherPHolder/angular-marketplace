/** One line in the studio. */
export interface WheelOfOffersRow {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface WheelOfOffersOptions {
  readonly title: string;
  readonly rows: readonly WheelOfOffersRow[];
}

export const WHEEL_OF_OFFERS_DEFAULTS: WheelOfOffersOptions = {
  title: 'Spin the wheel',
  rows: [
    {
      name: 'Five percent',
      text: 'On your next order',
    },
    {
      name: 'Free delivery',
      text: 'Once, any order',
    },
    {
      name: 'A small gift',
      text: 'With your next parcel',
    },
  ],
};

/** Fills the gaps. */
export function readWheelOfOffersOptions(
  options: Partial<WheelOfOffersOptions> = {},
): WheelOfOffersOptions {
  return { ...WHEEL_OF_OFFERS_DEFAULTS, ...options };
}
