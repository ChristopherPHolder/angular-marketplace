/** What a market can choose about this widget. */
export interface ConnectedBuyersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONNECTED_BUYERS_DEFAULTS: ConnectedBuyersOptions = {
  title: 'Connections by how they run',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readConnectedBuyersOptions(
  options: Partial<ConnectedBuyersOptions> = {},
): ConnectedBuyersOptions {
  const chosen = { ...CONNECTED_BUYERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
