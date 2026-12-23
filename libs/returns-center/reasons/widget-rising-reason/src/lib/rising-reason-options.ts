/** What a market can choose about this widget. */
export interface RisingReasonOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RISING_REASON_DEFAULTS: RisingReasonOptions = {
  title: 'Rising reasons',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRisingReasonOptions(
  options: Partial<RisingReasonOptions> = {},
): RisingReasonOptions {
  return { ...RISING_REASON_DEFAULTS, ...options };
}
