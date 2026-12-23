/** What a market can choose about this widget. */
export interface BrokerResponseOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROKER_RESPONSE_DEFAULTS: BrokerResponseOptions = {
  title: 'Waiting for a broker',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBrokerResponseOptions(
  options: Partial<BrokerResponseOptions> = {},
): BrokerResponseOptions {
  const chosen = { ...BROKER_RESPONSE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
