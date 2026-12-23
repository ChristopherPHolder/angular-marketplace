/** What a market can choose about this widget. */
export interface MyNextShiftOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_NEXT_SHIFT_DEFAULTS: MyNextShiftOptions = {
  title: 'Your next shift',
  link: 'See the shift',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readMyNextShiftOptions(
  options: Partial<MyNextShiftOptions> = {},
): MyNextShiftOptions {
  return { ...MY_NEXT_SHIFT_DEFAULTS, ...options };
}
