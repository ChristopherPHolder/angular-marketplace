/** What a market can choose about this widget. */
export interface BestCarrierOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_CARRIER_DEFAULTS: BestCarrierOptions = {
  title: 'Best carrier',
  link: 'Open the carrier',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBestCarrierOptions(
  options: Partial<BestCarrierOptions> = {},
): BestCarrierOptions {
  return { ...BEST_CARRIER_DEFAULTS, ...options };
}
