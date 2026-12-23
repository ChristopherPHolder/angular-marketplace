/** What a market can choose about this widget. */
export interface ConnectorHealthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONNECTOR_HEALTH_DEFAULTS: ConnectorHealthOptions = {
  title: 'Connectors',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readConnectorHealthOptions(
  options: Partial<ConnectorHealthOptions> = {},
): ConnectorHealthOptions {
  const chosen = { ...CONNECTOR_HEALTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
