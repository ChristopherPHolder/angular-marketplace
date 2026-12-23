/** What a market can choose about this widget. */
export interface ShipOnTimeOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHIP_ON_TIME_DEFAULTS: ShipOnTimeOptions = {
  title: 'Shipped on time',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readShipOnTimeOptions(
  options: Partial<ShipOnTimeOptions> = {},
): ShipOnTimeOptions {
  return { ...SHIP_ON_TIME_DEFAULTS, ...options };
}
