/** What a market can choose about this widget. */
export interface NextReplenishmentOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_REPLENISHMENT_DEFAULTS: NextReplenishmentOptions = {
  title: 'Next promise due',
  link: 'Open the order',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextReplenishmentOptions(
  options: Partial<NextReplenishmentOptions> = {},
): NextReplenishmentOptions {
  return { ...NEXT_REPLENISHMENT_DEFAULTS, ...options };
}
