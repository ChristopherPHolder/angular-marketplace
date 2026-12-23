/** What a market can choose about this widget. */
export interface BiggestMoverOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BIGGEST_MOVER_DEFAULTS: BiggestMoverOptions = {
  title: 'Biggest mover',
  link: 'Open the listing',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBiggestMoverOptions(
  options: Partial<BiggestMoverOptions> = {},
): BiggestMoverOptions {
  return { ...BIGGEST_MOVER_DEFAULTS, ...options };
}
