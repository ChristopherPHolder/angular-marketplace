/** What a market can choose about this widget. */
export interface CutOffClockOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CUT_OFF_CLOCK_DEFAULTS: CutOffClockOptions = {
  title: 'Cut-off clock',
  link: 'Open the parcel',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCutOffClockOptions(
  options: Partial<CutOffClockOptions> = {},
): CutOffClockOptions {
  return { ...CUT_OFF_CLOCK_DEFAULTS, ...options };
}
