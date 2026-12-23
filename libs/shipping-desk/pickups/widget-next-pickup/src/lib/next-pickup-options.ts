/** What a market can choose about this widget. */
export interface NextPickupOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_PICKUP_DEFAULTS: NextPickupOptions = {
  title: 'Next pickup',
  link: 'Open the pickup',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextPickupOptions(
  options: Partial<NextPickupOptions> = {},
): NextPickupOptions {
  return { ...NEXT_PICKUP_DEFAULTS, ...options };
}
