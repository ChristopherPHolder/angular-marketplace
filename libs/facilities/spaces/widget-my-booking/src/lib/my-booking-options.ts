/** What a market can choose about this widget. */
export interface MyBookingOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_BOOKING_DEFAULTS: MyBookingOptions = {
  title: 'My next booking',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readMyBookingOptions(
  options: Partial<MyBookingOptions> = {},
): MyBookingOptions {
  return { ...MY_BOOKING_DEFAULTS, ...options };
}
