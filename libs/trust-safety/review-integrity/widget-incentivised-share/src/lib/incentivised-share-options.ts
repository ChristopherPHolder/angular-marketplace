/** What a market can choose about this widget. */
export interface IncentivisedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const INCENTIVISED_SHARE_DEFAULTS: IncentivisedShareOptions = {
  title: 'Reviews from purchases',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readIncentivisedShareOptions(
  options: Partial<IncentivisedShareOptions> = {},
): IncentivisedShareOptions {
  return { ...INCENTIVISED_SHARE_DEFAULTS, ...options };
}
