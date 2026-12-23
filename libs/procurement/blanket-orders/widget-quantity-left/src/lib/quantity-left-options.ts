/** What a market can choose about this widget. */
export interface QuantityLeftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUANTITY_LEFT_DEFAULTS: QuantityLeftOptions = {
  title: 'Called off so far',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readQuantityLeftOptions(
  options: Partial<QuantityLeftOptions> = {},
): QuantityLeftOptions {
  return { ...QUANTITY_LEFT_DEFAULTS, ...options };
}
