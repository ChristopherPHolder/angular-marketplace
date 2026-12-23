/** What a market can choose about this widget. */
export interface ShipmentsWithBrokerOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHIPMENTS_WITH_BROKER_DEFAULTS: ShipmentsWithBrokerOptions = {
  title: 'Shipments with brokers',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readShipmentsWithBrokerOptions(
  options: Partial<ShipmentsWithBrokerOptions> = {},
): ShipmentsWithBrokerOptions {
  return { ...SHIPMENTS_WITH_BROKER_DEFAULTS, ...options };
}
