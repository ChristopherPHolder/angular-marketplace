/** What a market can choose about this widget. */
export interface NextDeliveryOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_DELIVERY_DEFAULTS: NextDeliveryOptions = {
  title: 'Next delivery',
  link: 'See the report',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextDeliveryOptions(
  options: Partial<NextDeliveryOptions> = {},
): NextDeliveryOptions {
  return { ...NEXT_DELIVERY_DEFAULTS, ...options };
}
