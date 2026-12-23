/** What a market can choose about this widget. */
export interface ClickUpliftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLICK_UPLIFT_DEFAULTS: ClickUpliftOptions = {
  title: 'Clicks with a badge',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readClickUpliftOptions(
  options: Partial<ClickUpliftOptions> = {},
): ClickUpliftOptions {
  return { ...CLICK_UPLIFT_DEFAULTS, ...options };
}
