/** What a market can choose about this widget. */
export interface NewConnectorsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_CONNECTORS_DEFAULTS: NewConnectorsOptions = {
  title: 'New connectors',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewConnectorsOptions(
  options: Partial<NewConnectorsOptions> = {},
): NewConnectorsOptions {
  const chosen = { ...NEW_CONNECTORS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
